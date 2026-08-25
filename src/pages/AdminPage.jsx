import React, { useState, useEffect, useMemo } from 'react';
import { PageLayout } from '../components/layout/PageLayout.jsx';
import { Pagination } from '../components/ui/Pagination.jsx';
import { getManifest, createLocalDocument, updateLocalDocument, deleteLocalDocument } from '../services/manifestService.js';
import { navigateTo } from '../utils/router.js';

const MAX_MARKDOWN_FILE_SIZE = 2 * 1024 * 1024; // 2 MB
const ADMIN_DOCS_PER_PAGE = 5;

export function AdminPage() {
  const isDev = import.meta.env.DEV;

  const [documents, setDocuments] = useState([]);
  const [siteTitle, setSiteTitle] = useState('DocsViewer');
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('create'); // 'create' | 'edit'
  const [deleteTarget, setDeleteTarget] = useState(null); // Document to delete

  // Form States
  const [formOriginalSlug, setFormOriginalSlug] = useState('');
  const [formTitle, setFormTitle] = useState('');
  const [formSlug, setFormSlug] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formCategory, setFormCategory] = useState('General');
  const [formVersion, setFormVersion] = useState('v1.0.0');
  const [formAuthor, setFormAuthor] = useState('');
  const [formDate, setFormDate] = useState(new Date().toISOString().split('T')[0]);
  const [formMarkdownContent, setFormMarkdownContent] = useState('');
  const [formFileName, setFormFileName] = useState('');
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  const loadDocuments = async () => {
    setLoading(true);
    try {
      const manifest = await getManifest(true);
      setDocuments(manifest.documents || []);
      setSiteTitle(manifest.siteTitle || 'DocsViewer');
    } catch (err) {
      console.error('Failed to load documents:', err);
      showToast('Gagal memuat daftar dokumen.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    document.title = `Manajemen Dokumentasi | ${siteTitle}`;
    if (isDev) {
      loadDocuments();
    }
  }, [isDev, siteTitle]);

  // Pagination calculation
  const totalPages = Math.ceil(documents.length / ADMIN_DOCS_PER_PAGE) || 1;

  // Auto-adjust page if current page exceeds total pages (e.g. after deletion)
  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(Math.max(1, totalPages));
    }
  }, [currentPage, totalPages]);

  const paginatedDocs = useMemo(() => {
    const start = (currentPage - 1) * ADMIN_DOCS_PER_PAGE;
    return documents.slice(start, start + ADMIN_DOCS_PER_PAGE);
  }, [documents, currentPage]);

  const slugify = (text) => {
    return (text || '')
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  };

  const handleTitleChange = (val) => {
    setFormTitle(val);
    if (modalMode === 'create') {
      setFormSlug(slugify(val));
    }
  };

  const handleOpenCreateModal = () => {
    setModalMode('create');
    setFormOriginalSlug('');
    setFormTitle('');
    setFormSlug('');
    setFormDescription('');
    setFormCategory('Feature');
    setFormVersion('v1.0.0');
    setFormAuthor('Engineering Team');
    setFormDate(new Date().toISOString().split('T')[0]);
    setFormMarkdownContent('# Judul Dokumentasi Baru\n\nTulis isi dokumentasi di sini...\n\n> [!NOTE]\n> Catatan penting.');
    setFormFileName('');
    setFormError('');
    setIsModalOpen(true);
  };

  const handleOpenEditModal = async (doc) => {
    setModalMode('edit');
    setFormOriginalSlug(doc.slug);
    setFormTitle(doc.title || '');
    setFormSlug(doc.slug || '');
    setFormDescription(doc.description || '');
    setFormCategory(doc.category || 'General');
    setFormVersion(doc.version || '');
    setFormAuthor(doc.author || '');
    setFormDate(doc.date || new Date().toISOString().split('T')[0]);
    setFormFileName('');
    setFormError('');
    setIsModalOpen(true);

    // Fetch existing markdown content for editing
    try {
      const res = await fetch(doc.file || `./docs/${doc.slug}.md`);
      if (res.ok) {
        const text = await res.text();
        setFormMarkdownContent(text);
      }
    } catch (err) {
      console.warn('Could not load markdown content for editing:', err);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.name.endsWith('.md')) {
      setFormError('Hanya berkas berekstensi .md yang diperbolehkan.');
      return;
    }

    if (file.size > MAX_MARKDOWN_FILE_SIZE) {
      setFormError('Ukuran berkas Markdown tidak boleh melebihi 2 MB.');
      return;
    }

    setFormError('');
    setFormFileName(file.name);

    const reader = new FileReader();
    reader.onload = (event) => {
      setFormMarkdownContent(event.target.result || '');
    };
    reader.onerror = () => {
      setFormError('Gagal membaca berkas file.');
    };
    reader.readAsText(file);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!formTitle.trim()) {
      setFormError('Judul dokumentasi wajib diisi.');
      return;
    }

    const cleanSlug = slugify(formSlug);
    if (!cleanSlug) {
      setFormError('Slug dokumen wajib diisi.');
      return;
    }

    if (!formMarkdownContent.trim()) {
      setFormError('Konten file Markdown tidak boleh kosong.');
      return;
    }

    setFormSubmitting(true);

    try {
      if (modalMode === 'create') {
        await createLocalDocument({
          title: formTitle,
          slug: cleanSlug,
          description: formDescription,
          category: formCategory,
          version: formVersion,
          author: formAuthor,
          date: formDate,
          content: formMarkdownContent
        });
        showToast(`Dokumen "${formTitle}" berhasil dibuat.`);
      } else {
        await updateLocalDocument({
          originalSlug: formOriginalSlug,
          title: formTitle,
          slug: cleanSlug,
          description: formDescription,
          category: formCategory,
          version: formVersion,
          author: formAuthor,
          date: formDate,
          content: formMarkdownContent
        });
        showToast(`Dokumen "${formTitle}" berhasil diperbarui.`);
      }

      setIsModalOpen(false);
      await loadDocuments();
    } catch (err) {
      console.error('Error submitting form:', err);
      setFormError(err.message || 'Terjadi kesalahan saat menyimpan dokumen.');
    } finally {
      setFormSubmitting(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;

    try {
      await deleteLocalDocument(deleteTarget.slug);
      showToast(`Dokumen "${deleteTarget.title}" berhasil dihapus.`);
      setDeleteTarget(null);
      await loadDocuments();
    } catch (err) {
      console.error('Error deleting document:', err);
      showToast(err.message || 'Gagal menghapus dokumen.', 'error');
    }
  };

  // Production Guard View
  if (!isDev) {
    return (
      <PageLayout layout="wide" isDocView={false}>
        <div className="py-16 text-center max-w-lg mx-auto space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto shadow-inner">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold text-zinc-900 dark:text-white">
              Halaman Khusus Local Development
            </h2>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Fitur <strong>Local Documentation Management</strong> hanya tersedia saat aplikasi dijalankan di lingkungan pengembangan lokal melalui <code>npm run dev</code>.
            </p>
          </div>

          <div>
            <button
              type="button"
              onClick={() => navigateTo('')}
              className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-all shadow-md shadow-indigo-500/20 cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span>Kembali ke Beranda</span>
            </button>
          </div>
        </div>
      </PageLayout>
    );
  }

  return (
    <>
      {/* Viewport Fixed Toast Notification (Placed outside transformed containers) */}
      {toast && (
        <div
          className={`fixed top-6 right-6 z-[9999] px-4 py-3 rounded-xl shadow-2xl flex items-center space-x-2.5 text-xs font-semibold ${
            toast.type === 'error'
              ? 'bg-red-600 text-white shadow-red-500/25'
              : 'bg-emerald-600 text-white shadow-emerald-500/25'
          }`}
        >
          {toast.type === 'error' ? (
            <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
          <span>{toast.message}</span>
        </div>
      )}

      <PageLayout layout="wide" isDocView={false}>
        <div className="py-4 space-y-8">
          {/* Page Header & Navigation */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-6">
            <div>
              <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 border border-indigo-200/60 dark:border-indigo-800/60 mb-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>Local Development Mode</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
                Manajemen Dokumentasi
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
                Kelola berkas Markdown di <code>public/docs/</code> dan katalog <code>public/manifest.json</code> langsung dari browser.
              </p>
            </div>

            {/* Header Actions (Home button & Create button) */}
            <div className="flex items-center space-x-3 flex-shrink-0">
              <button
                type="button"
                onClick={() => navigateTo('')}
                className="inline-flex items-center space-x-1.5 px-3.5 py-2.5 rounded-xl bg-zinc-100 hover:bg-zinc-200/80 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 border border-zinc-200/80 dark:border-zinc-700 text-xs font-semibold transition-all cursor-pointer"
                title="Kembali ke Halaman Beranda"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                <span>Beranda</span>
              </button>

              <button
                type="button"
                onClick={handleOpenCreateModal}
                className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-md shadow-indigo-500/20 transition-all cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
                <span>Tambah Dokumen Baru</span>
              </button>
            </div>
          </div>

          {/* Documents Table Container (Wide View) */}
          <div className="overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#12141c] shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/50 text-zinc-500 dark:text-zinc-400 font-semibold uppercase tracking-wider">
                    <th className="py-3.5 px-4 sm:px-6">Judul &amp; Deskripsi</th>
                    <th className="py-3.5 px-4 sm:px-6">Slug &amp; Berkas</th>
                    <th className="py-3.5 px-4 sm:px-6">Kategori &amp; Versi</th>
                    <th className="py-3.5 px-4 sm:px-6">Tanggal</th>
                    <th className="py-3.5 px-4 sm:px-6 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/80 text-zinc-700 dark:text-zinc-300 font-normal">
                  {paginatedDocs.map((doc) => (
                    <tr key={doc.slug} className="hover:bg-zinc-50/60 dark:hover:bg-zinc-900/30 transition-colors">
                      <td className="py-4 px-4 sm:px-6 max-w-sm">
                        <div className="font-bold text-zinc-900 dark:text-white text-sm leading-snug">
                          {doc.title}
                        </div>
                        {doc.description && (
                          <p className="mt-0.5 text-zinc-500 dark:text-zinc-400 text-xs line-clamp-1">
                            {doc.description}
                          </p>
                        )}
                      </td>

                      <td className="py-4 px-4 sm:px-6">
                        <code className="px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-indigo-600 dark:text-indigo-400 font-mono text-[11px]">
                          {doc.slug}
                        </code>
                        <div className="text-[11px] text-zinc-400 dark:text-zinc-500 mt-1">
                          {doc.file || `./docs/${doc.slug}.md`}
                        </div>
                      </td>

                      <td className="py-4 px-4 sm:px-6">
                        <div className="flex items-center space-x-1.5">
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold uppercase bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300">
                            {doc.category || 'General'}
                          </span>
                          {doc.version && (
                            <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200/50 dark:border-indigo-800/50">
                              {doc.version}
                            </span>
                          )}
                        </div>
                      </td>

                      <td className="py-4 px-4 sm:px-6 text-zinc-500 dark:text-zinc-400">
                        {doc.date || '-'}
                      </td>

                      <td className="py-4 px-4 sm:px-6 text-right">
                        <div className="flex items-center justify-end space-x-2">
                          {/* Preview / View Link */}
                          <a
                            href={`#/${doc.slug}`}
                            className="p-1.5 rounded-lg text-zinc-500 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                            title="Buka Dokumen"
                            aria-label={`Buka dokumen ${doc.title}`}
                          >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                          </a>

                          {/* Edit Button */}
                          <button
                            type="button"
                            onClick={() => handleOpenEditModal(doc)}
                            className="p-1.5 rounded-lg text-zinc-500 hover:text-amber-600 dark:hover:text-amber-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                            title="Edit Metadata &amp; Konten"
                            aria-label={`Edit dokumen ${doc.title}`}
                          >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                          </button>

                          {/* Delete Button */}
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(doc)}
                            className="p-1.5 rounded-lg text-zinc-500 hover:text-red-600 dark:hover:text-red-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                            title="Hapus Dokumen"
                            aria-label={`Hapus dokumen ${doc.title}`}
                          >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Empty State */}
          {documents.length === 0 && (
            <div className="text-center py-12 text-zinc-500 dark:text-zinc-400">
              Belum ada dokumentasi. Klik tombol "+ Tambah Dokumen Baru" untuk membuat dokumen pertama.
            </div>
          )}

          {/* Table Pagination */}
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />

          {/* Modal Create / Edit */}
          {isModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <div
                className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
                onClick={() => !formSubmitting && setIsModalOpen(false)}
              />

              <div className="relative w-full max-w-2xl bg-white dark:bg-[#12141c] rounded-2xl shadow-2xl border border-zinc-200 dark:border-zinc-800 p-6 overflow-y-auto max-h-[90vh] z-10">
                <div className="flex items-center justify-between pb-4 border-b border-zinc-200 dark:border-zinc-800">
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-white">
                    {modalMode === 'create' ? 'Tambah Dokumen Baru' : `Edit Dokumen: ${formOriginalSlug}`}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="p-1 rounded-lg text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 cursor-pointer"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                {formError && (
                  <div className="mt-4 p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-xs font-medium">
                    {formError}
                  </div>
                )}

                <form onSubmit={handleFormSubmit} className="mt-5 space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Title */}
                    <div className="sm:col-span-2">
                      <label className="block font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                        Judul Dokumentasi <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formTitle}
                        onChange={(e) => handleTitleChange(e.target.value)}
                        placeholder="Contoh: Pembaruan Fitur Halaman Products"
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                      />
                    </div>

                    {/* Slug */}
                    <div className="sm:col-span-2">
                      <label className="block font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                        Slug URL <span className="text-red-500">*</span>
                      </label>
                      <div className="flex items-center space-x-2">
                        <span className="text-zinc-400 font-mono">#/</span>
                        <input
                          type="text"
                          required
                          value={formSlug}
                          onChange={(e) => setFormSlug(slugify(e.target.value))}
                          placeholder="pembaruan-fitur-halaman-products"
                          className="flex-1 px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 text-zinc-900 dark:text-white font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                        />
                      </div>
                    </div>

                    {/* Description */}
                    <div className="sm:col-span-2">
                      <label className="block font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                        Deskripsi Singkat
                      </label>
                      <input
                        type="text"
                        value={formDescription}
                        onChange={(e) => setFormDescription(e.target.value)}
                        placeholder="Ringkasan pembaruan yang tampil pada kartu beranda..."
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                      />
                    </div>

                    {/* Category */}
                    <div>
                      <label className="block font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                        Kategori
                      </label>
                      <input
                        type="text"
                        value={formCategory}
                        onChange={(e) => setFormCategory(e.target.value)}
                        placeholder="Feature, Dashboard, Guide, dll"
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                      />
                    </div>

                    {/* Version */}
                    <div>
                      <label className="block font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                        Versi
                      </label>
                      <input
                        type="text"
                        value={formVersion}
                        onChange={(e) => setFormVersion(e.target.value)}
                        placeholder="v1.0.0"
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 text-zinc-900 dark:text-white font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                      />
                    </div>

                    {/* Author */}
                    <div>
                      <label className="block font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                        Penulis / Tim
                      </label>
                      <input
                        type="text"
                        value={formAuthor}
                        onChange={(e) => setFormAuthor(e.target.value)}
                        placeholder="Frontend Team, Security, dll"
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                      />
                    </div>

                    {/* Date */}
                    <div>
                      <label className="block font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                        Tanggal
                      </label>
                      <input
                        type="text"
                        value={formDate}
                        onChange={(e) => setFormDate(e.target.value)}
                        placeholder="25 Agustus 2026 atau 2026-08-25"
                        className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                      />
                    </div>
                  </div>

                  {/* Markdown File Upload & Content Area */}
                  <div className="pt-2">
                    <label className="block font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                      Unggah File Markdown (.md) atau Edit Langsung <span className="text-red-500">*</span>
                    </label>

                    <div className="flex items-center space-x-3 mb-2">
                      <label className="px-3 py-1.5 rounded-lg bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 font-medium cursor-pointer transition-colors flex items-center space-x-1.5">
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                        </svg>
                        <span>Pilih File .md</span>
                        <input
                          type="file"
                          accept=".md,text/markdown"
                          onChange={handleFileUpload}
                          className="hidden"
                        />
                      </label>
                      {formFileName && (
                        <span className="text-emerald-600 dark:text-emerald-400 font-medium truncate max-w-xs">
                          ✓ {formFileName}
                        </span>
                      )}
                      <span className="text-[11px] text-zinc-400">Maks. 2 MB</span>
                    </div>

                    <textarea
                      rows={8}
                      required
                      value={formMarkdownContent}
                      onChange={(e) => setFormMarkdownContent(e.target.value)}
                      placeholder="# Tulis isi dokumen Markdown di sini..."
                      className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 text-zinc-900 dark:text-zinc-100 font-mono text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/50 leading-relaxed"
                    />
                  </div>

                  {/* Modal Buttons */}
                  <div className="flex items-center justify-end space-x-3 pt-4 border-t border-zinc-200 dark:border-zinc-800">
                    <button
                      type="button"
                      disabled={formSubmitting}
                      onClick={() => setIsModalOpen(false)}
                      className="px-4 py-2 rounded-xl bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 font-semibold cursor-pointer transition-colors"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      disabled={formSubmitting}
                      className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-md shadow-indigo-500/20 cursor-pointer transition-colors disabled:opacity-50"
                    >
                      {formSubmitting ? 'Menyimpan...' : modalMode === 'create' ? 'Simpan Dokumen' : 'Perbarui Dokumen'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Delete Confirmation Modal */}
          {deleteTarget && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <div
                className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
                onClick={() => setDeleteTarget(null)}
              />

              <div className="relative w-full max-w-md bg-white dark:bg-[#12141c] rounded-2xl shadow-2xl border border-zinc-200 dark:border-zinc-800 p-6 z-10">
                <div className="w-12 h-12 rounded-xl bg-red-50 dark:bg-red-950/60 text-red-600 dark:text-red-400 flex items-center justify-center mb-4">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </div>

                <h3 className="text-base font-bold text-zinc-900 dark:text-white">
                  Hapus Dokumen?
                </h3>
                <p className="mt-2 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  Apakah Anda yakin ingin menghapus <strong>"{deleteTarget.title}"</strong>?
                </p>
                <div className="mt-3 p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 text-[11px] text-zinc-500 space-y-1">
                  <div>• Menghapus file <code>public/docs/{deleteTarget.slug}.md</code> dari disk lokal.</div>
                  <div>• Menghapus entri dari <code>public/manifest.json</code>.</div>
                </div>

                <div className="flex items-center justify-end space-x-3 mt-6">
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(null)}
                    className="px-4 py-2 rounded-xl bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 text-xs font-semibold cursor-pointer transition-colors"
                  >
                    Batal
                  </button>
                  <button
                    type="button"
                    onClick={handleDeleteConfirm}
                    className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-semibold shadow-md shadow-red-500/20 cursor-pointer transition-colors"
                  >
                    Ya, Hapus Dokumen
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </PageLayout>
    </>
  );
}
