import fs from 'fs';
import path from 'path';

const MAX_MARKDOWN_FILE_SIZE = 2 * 1024 * 1024; // 2 MB

function sanitizeSlug(slug) {
  if (!slug || typeof slug !== 'string') return '';
  return slug
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function isValidSlug(slug) {
  if (!slug || typeof slug !== 'string') return false;
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug);
}

export function localDocsPlugin() {
  const docsDir = path.resolve(process.cwd(), 'public/docs');
  const manifestPath = path.resolve(process.cwd(), 'public/manifest.json');

  function readManifest() {
    try {
      if (!fs.existsSync(manifestPath)) {
        return { siteTitle: 'DocViewer', siteDescription: 'Documentation Engine', documents: [] };
      }
      const raw = fs.readFileSync(manifestPath, 'utf-8');
      return JSON.parse(raw);
    } catch (err) {
      console.error('[localDocsPlugin] Error reading manifest:', err);
      return { siteTitle: 'DocViewer', siteDescription: 'Documentation Engine', documents: [] };
    }
  }

  function writeManifest(data) {
    fs.writeFileSync(manifestPath, JSON.stringify(data, null, 2) + '\n', 'utf-8');
  }

  return {
    name: 'vite-plugin-local-docs',
    apply: 'serve', // Active only in local dev server (npm run dev)
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = req.url ? req.url.split('?')[0] : '';

        if (!url.startsWith('/__dev/docs')) {
          return next();
        }

        // Helper to send JSON response
        const sendJson = (status, payload) => {
          res.writeHead(status, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify(payload));
        };

        // Parse JSON Body
        const parseBody = () =>
          new Promise((resolve, reject) => {
            let body = '';
            req.on('data', (chunk) => {
              body += chunk;
              if (body.length > MAX_MARKDOWN_FILE_SIZE + 1024 * 100) {
                reject(new Error('Payload too large'));
              }
            });
            req.on('end', () => {
              try {
                resolve(body ? JSON.parse(body) : {});
              } catch (e) {
                reject(new Error('Invalid JSON format'));
              }
            });
            req.on('error', reject);
          });

        try {
          // Ensure docs directory exists
          if (!fs.existsSync(docsDir)) {
            fs.mkdirSync(docsDir, { recursive: true });
          }

          // 1. GET /__dev/docs
          if (req.method === 'GET' && url === '/__dev/docs') {
            const manifest = readManifest();
            return sendJson(200, { success: true, manifest });
          }

          // 2. POST /__dev/docs (Create new documentation)
          if (req.method === 'POST' && url === '/__dev/docs') {
            const body = await parseBody();
            const { title, description, date, version, author, category, content } = body;
            const slug = sanitizeSlug(body.slug || title);

            if (!title || !title.trim()) {
              return sendJson(400, { success: false, message: 'Judul dokumentasi wajib diisi.' });
            }

            if (!isValidSlug(slug)) {
              return sendJson(400, { success: false, message: 'Format slug tidak valid. Gunakan huruf kecil, angka, dan strip (-).' });
            }

            if (content === undefined || content === null || typeof content !== 'string' || !content.trim()) {
              return sendJson(400, { success: false, message: 'Konten file Markdown tidak boleh kosong.' });
            }

            const contentBuffer = Buffer.from(content, 'utf-8');
            if (contentBuffer.length > MAX_MARKDOWN_FILE_SIZE) {
              return sendJson(400, { success: false, message: 'Ukuran file Markdown tidak boleh melebihi 2 MB.' });
            }

            const manifest = readManifest();
            const existingIndex = (manifest.documents || []).findIndex((d) => d.slug === slug);
            if (existingIndex !== -1) {
              return sendJson(400, { success: false, message: `Dokumen dengan slug "${slug}" sudah ada.` });
            }

            const mdFileName = `${slug}.md`;
            const mdFilePath = path.join(docsDir, mdFileName);
            const relativeDocPath = `./docs/${mdFileName}`;

            // Atomic Operation: Write Markdown -> Update Manifest -> Rollback if manifest fails
            try {
              fs.writeFileSync(mdFilePath, content, 'utf-8');
            } catch (err) {
              return sendJson(500, { success: false, message: 'Gagal menyimpan file Markdown.' });
            }

            try {
              const newDoc = {
                slug,
                file: relativeDocPath,
                title: title.trim(),
                description: (description || '').trim(),
                date: date || new Date().toISOString().split('T')[0],
                version: (version || '').trim() || undefined,
                author: (author || '').trim() || undefined,
                category: (category || '').trim() || 'General'
              };

              manifest.documents = manifest.documents || [];
              manifest.documents.unshift(newDoc);
              writeManifest(manifest);

              return sendJson(201, { success: true, message: 'Dokumen berhasil ditambahkan.', document: newDoc });
            } catch (err) {
              // Rollback written file
              if (fs.existsSync(mdFilePath)) {
                fs.unlinkSync(mdFilePath);
              }
              return sendJson(500, { success: false, message: 'Gagal memperbarui manifest.json.' });
            }
          }

          // 3. PUT /__dev/docs (Update existing documentation)
          if (req.method === 'PUT' && url.startsWith('/__dev/docs')) {
            const body = await parseBody();
            const { originalSlug, title, description, date, version, author, category, content } = body;
            const newSlug = sanitizeSlug(body.slug || originalSlug);

            if (!originalSlug || !isValidSlug(originalSlug)) {
              return sendJson(400, { success: false, message: 'Slug dokumen awal tidak valid.' });
            }

            if (!title || !title.trim()) {
              return sendJson(400, { success: false, message: 'Judul dokumentasi wajib diisi.' });
            }

            if (!isValidSlug(newSlug)) {
              return sendJson(400, { success: false, message: 'Format slug baru tidak valid.' });
            }

            const manifest = readManifest();
            const docIndex = (manifest.documents || []).findIndex((d) => d.slug === originalSlug);
            if (docIndex === -1) {
              return sendJson(404, { success: false, message: `Dokumen dengan slug "${originalSlug}" tidak ditemukan.` });
            }

            // If slug changed, check if newSlug conflicts
            if (newSlug !== originalSlug) {
              const conflictIndex = manifest.documents.findIndex((d) => d.slug === newSlug);
              if (conflictIndex !== -1) {
                return sendJson(400, { success: false, message: `Dokumen dengan slug "${newSlug}" sudah ada.` });
              }
            }

            const oldFileName = `${originalSlug}.md`;
            const newFileName = `${newSlug}.md`;
            const oldFilePath = path.join(docsDir, oldFileName);
            const newFilePath = path.join(docsDir, newFileName);

            // Handle content / rename
            let previousFileBackup = null;
            if (fs.existsSync(oldFilePath)) {
              previousFileBackup = fs.readFileSync(oldFilePath, 'utf-8');
            }

            try {
              if (content !== undefined && content !== null && typeof content === 'string' && content.trim()) {
                const contentBuffer = Buffer.from(content, 'utf-8');
                if (contentBuffer.length > MAX_MARKDOWN_FILE_SIZE) {
                  return sendJson(400, { success: false, message: 'Ukuran file Markdown tidak boleh melebihi 2 MB.' });
                }
                fs.writeFileSync(newFilePath, content, 'utf-8');
                if (newSlug !== originalSlug && fs.existsSync(oldFilePath)) {
                  fs.unlinkSync(oldFilePath);
                }
              } else if (newSlug !== originalSlug && fs.existsSync(oldFilePath)) {
                fs.renameSync(oldFilePath, newFilePath);
              }
            } catch (err) {
              return sendJson(500, { success: false, message: 'Gagal memperbarui file Markdown di disk.' });
            }

            try {
              const updatedDoc = {
                ...manifest.documents[docIndex],
                slug: newSlug,
                file: `./docs/${newFileName}`,
                title: title.trim(),
                description: (description || '').trim(),
                date: date || manifest.documents[docIndex].date,
                version: (version || '').trim() || undefined,
                author: (author || '').trim() || undefined,
                category: (category || '').trim() || 'General'
              };

              manifest.documents[docIndex] = updatedDoc;
              writeManifest(manifest);

              return sendJson(200, { success: true, message: 'Dokumen berhasil diperbarui.', document: updatedDoc });
            } catch (err) {
              // Rollback file changes
              if (previousFileBackup !== null) {
                fs.writeFileSync(oldFilePath, previousFileBackup, 'utf-8');
                if (newSlug !== originalSlug && fs.existsSync(newFilePath)) {
                  fs.unlinkSync(newFilePath);
                }
              }
              return sendJson(500, { success: false, message: 'Gagal memperbarui manifest.json.' });
            }
          }

          // 4. DELETE /__dev/docs/:slug (Delete documentation)
          if (req.method === 'DELETE' && url.startsWith('/__dev/docs/')) {
            const slug = sanitizeSlug(url.replace('/__dev/docs/', ''));

            if (!isValidSlug(slug)) {
              return sendJson(400, { success: false, message: 'Format slug tidak valid.' });
            }

            const manifest = readManifest();
            const docIndex = (manifest.documents || []).findIndex((d) => d.slug === slug);
            if (docIndex === -1) {
              return sendJson(404, { success: false, message: `Dokumen dengan slug "${slug}" tidak ditemukan.` });
            }

            const targetFileName = `${slug}.md`;
            const targetFilePath = path.join(docsDir, targetFileName);

            let backupContent = null;
            if (fs.existsSync(targetFilePath)) {
              backupContent = fs.readFileSync(targetFilePath, 'utf-8');
              try {
                fs.unlinkSync(targetFilePath);
              } catch (err) {
                return sendJson(500, { success: false, message: 'Gagal menghapus file Markdown.' });
              }
            }

            try {
              const removedDoc = manifest.documents.splice(docIndex, 1)[0];
              writeManifest(manifest);

              return sendJson(200, { success: true, message: 'Dokumen berhasil dihapus.', document: removedDoc });
            } catch (err) {
              // Rollback deleted file
              if (backupContent !== null) {
                fs.writeFileSync(targetFilePath, backupContent, 'utf-8');
              }
              return sendJson(500, { success: false, message: 'Gagal memperbarui manifest.json setelah penghapusan.' });
            }
          }

          return sendJson(404, { success: false, message: 'Endpoint development API tidak ditemukan.' });
        } catch (globalErr) {
          console.error('[localDocsPlugin] Unexpected error:', globalErr);
          return sendJson(500, { success: false, message: globalErr.message || 'Internal server error' });
        }
      });
    }
  };
}
