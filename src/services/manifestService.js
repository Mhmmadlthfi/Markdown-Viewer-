/**
 * Manifest Service
 * Loads and caches document metadata from public/manifest.json.
 * Provides local development CRUD operations when running under Vite dev server.
 */

let cachedManifest = null;

export function clearManifestCache() {
  cachedManifest = null;
}

export async function getManifest(forceRefresh = false) {
  if (cachedManifest && !forceRefresh) return cachedManifest;

  try {
    const res = await fetch(`./manifest.json?_t=${Date.now()}`);
    if (!res.ok) {
      throw new Error(`Failed to load manifest.json (status: ${res.status})`);
    }
    cachedManifest = await res.json();
    return cachedManifest;
  } catch (err) {
    console.warn('Could not fetch manifest.json, falling back to default manifest', err);
    cachedManifest = {
      siteTitle: 'DocViewer',
      siteDescription: 'Documentation Engine',
      documents: [
        {
          slug: 'documentation',
          file: './docs/documentation.md',
          title: 'System Documentation',
          description: 'Default documentation',
          date: '2026-08-25',
          version: 'v1.0.0',
          author: 'Engineering Team'
        }
      ]
    };
    return cachedManifest;
  }
}

/**
 * Local Development API: Create a new markdown document
 */
export async function createLocalDocument(data) {
  if (!import.meta.env.DEV) {
    throw new Error('Dokumentasi Management hanya tersedia pada local development mode.');
  }

  const response = await fetch('/__dev/docs', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });

  const resJson = await response.json();
  if (!response.ok || !resJson.success) {
    throw new Error(resJson.message || 'Gagal menambahkan dokumen baru.');
  }

  clearManifestCache();
  return resJson;
}

/**
 * Local Development API: Update existing markdown document & manifest
 */
export async function updateLocalDocument(data) {
  if (!import.meta.env.DEV) {
    throw new Error('Dokumentasi Management hanya tersedia pada local development mode.');
  }

  const response = await fetch('/__dev/docs', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });

  const resJson = await response.json();
  if (!response.ok || !resJson.success) {
    throw new Error(resJson.message || 'Gagal memperbarui dokumen.');
  }

  clearManifestCache();
  return resJson;
}

/**
 * Local Development API: Delete markdown document & manifest entry
 */
export async function deleteLocalDocument(slug) {
  if (!import.meta.env.DEV) {
    throw new Error('Dokumentasi Management hanya tersedia pada local development mode.');
  }

  const response = await fetch(`/__dev/docs/${slug}`, {
    method: 'DELETE'
  });

  const resJson = await response.json();
  if (!response.ok || !resJson.success) {
    throw new Error(resJson.message || 'Gagal menghapus dokumen.');
  }

  clearManifestCache();
  return resJson;
}
