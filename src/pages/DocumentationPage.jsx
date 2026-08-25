import React, { useEffect } from 'react';
import { PageLayout } from '../components/layout/PageLayout.jsx';
import { DocumentHeader } from '../components/documentation/DocumentHeader.jsx';
import { MarkdownRenderer } from '../components/documentation/MarkdownRenderer.jsx';
import { DocumentNavigation } from '../components/documentation/DocumentNavigation.jsx';
import { LoadingSkeleton } from '../components/ui/LoadingSkeleton.jsx';
import { NotFound } from '../components/ui/NotFound.jsx';
import { useDocument } from '../hooks/useDocument.js';
import { navigateTo } from '../utils/router.js';

export function DocumentationPage({ slug, mode = 'developer' }) {
  const {
    docMeta,
    html,
    rawMarkdown,
    headings,
    loading,
    error,
    prevDoc,
    nextDoc,
    siteTitle
  } = useDocument(slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (docMeta) {
      document.title = `${docMeta.title} — ${siteTitle || 'DocViewer'}`;
    }
  }, [slug, docMeta, siteTitle]);

  if (loading) {
    return (
      <PageLayout layout="reading" isDocView={true} mode={mode} headings={[]}>
        <LoadingSkeleton />
      </PageLayout>
    );
  }

  if (error) {
    if (error.type === 'NOT_FOUND') {
      return (
        <PageLayout layout="reading" isDocView={false} mode={mode}>
          <NotFound slug={slug} onBackHome={() => navigateTo('')} />
        </PageLayout>
      );
    }

    return (
      <PageLayout layout="reading" isDocView={false} mode={mode}>
        <div className="my-8 p-6 rounded-2xl border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/20 text-red-900 dark:text-red-300">
          <div className="flex items-start space-x-3">
            <svg className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <div>
              <h3 className="font-bold text-base text-red-800 dark:text-red-200">Gagal Memuat Dokumentasi</h3>
              <p className="mt-1 text-sm text-red-700 dark:text-red-400 leading-relaxed">
                {error.message || 'Terjadi kesalahan saat memuat berkas markdown.'}
              </p>
              <div className="mt-4 flex items-center space-x-3">
                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-semibold transition-colors shadow-sm cursor-pointer"
                >
                  Coba Muat Ulang
                </button>
                {mode !== 'reading' && (
                  <button
                    type="button"
                    onClick={() => navigateTo('')}
                    className="px-4 py-2 bg-zinc-200 dark:bg-zinc-800 hover:bg-zinc-300 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 rounded-xl text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Ke Daftar Dokumen
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout layout="reading" isDocView={true} mode={mode} headings={headings}>
      <DocumentHeader document={docMeta} rawMarkdown={rawMarkdown} />
      <MarkdownRenderer html={html} />
      <DocumentNavigation previous={prevDoc} next={nextDoc} mode={mode} />
    </PageLayout>
  );
}
