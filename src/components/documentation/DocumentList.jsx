import React, { useState, useMemo, useEffect } from 'react';
import { navigateTo, getAbsoluteReadingUrl } from '../../utils/router.js';
import { Pagination } from '../ui/Pagination.jsx';

const CARDS_PER_PAGE = 6;

export function DocumentList({ documents = [] }) {
  const isDev = import.meta.env.DEV;
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [copiedSlug, setCopiedSlug] = useState(null);

  // Filter documents based on search query
  const filteredDocs = useMemo(() => {
    if (!searchQuery.trim()) return documents;
    const q = searchQuery.toLowerCase().trim();
    return documents.filter((doc) => {
      const matchTitle = doc.title?.toLowerCase().includes(q);
      const matchDesc = doc.description?.toLowerCase().includes(q);
      const matchCategory = doc.category?.toLowerCase().includes(q);
      return matchTitle || matchDesc || matchCategory;
    });
  }, [documents, searchQuery]);

  // Reset page to 1 on search
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  // Pagination calculation
  const totalPages = Math.ceil(filteredDocs.length / CARDS_PER_PAGE) || 1;

  // Auto-adjust page if current page exceeds total pages (e.g. after filtering)
  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(Math.max(1, totalPages));
    }
  }, [currentPage, totalPages]);

  // Slice paginated items
  const paginatedDocs = useMemo(() => {
    const start = (currentPage - 1) * CARDS_PER_PAGE;
    return filteredDocs.slice(start, start + CARDS_PER_PAGE);
  }, [filteredDocs, currentPage]);

  const handleOpenDeveloperMode = (e, slug) => {
    e.preventDefault();
    navigateTo(slug);
  };

  const handleOpenReadingMode = (e, slug) => {
    e.preventDefault();
    e.stopPropagation();
    navigateTo(`read/${slug}`);
  };

  const handleCopyReadingLink = async (e, slug) => {
    e.preventDefault();
    e.stopPropagation();

    const readingUrl = getAbsoluteReadingUrl(slug);

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(readingUrl);
      } else {
        fallbackCopyText(readingUrl);
      }
      setCopiedSlug(slug);
      setTimeout(() => {
        setCopiedSlug((prev) => (prev === slug ? null : prev));
      }, 2000);
    } catch (err) {
      console.error('Failed to copy reading link:', err);
      fallbackCopyText(readingUrl);
      setCopiedSlug(slug);
      setTimeout(() => {
        setCopiedSlug((prev) => (prev === slug ? null : prev));
      }, 2000);
    }
  };

  return (
    <div className="py-4 space-y-8 animate-fadeIn">
      {/* Hub Header & Actions */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 border border-indigo-200/60 dark:border-indigo-800/60 mb-3">
            Documentation Hub
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white leading-tight">
            Pusat Dokumentasi Sistem
          </h1>
          <p className="mt-2 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Pilih salah satu dokumen di bawah untuk melihat rincian pembaruan, panduan teknis, dan catatan rilis sistem.
          </p>
        </div>

        {/* Development-Only Admin Action Button */}
        {isDev && (
          <div className="flex-shrink-0">
            <button
              type="button"
              onClick={() => navigateTo('admin/documents')}
              className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 dark:bg-indigo-950/60 dark:hover:bg-indigo-900/80 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-800/80 text-xs font-semibold shadow-xs transition-all cursor-pointer"
            >
              <svg className="w-4 h-4 text-indigo-600 dark:text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>Kelola Dokumen (Admin)</span>
            </button>
          </div>
        )}
      </div>

      {/* Search / Filter Input */}
      <div className="relative max-w-md">
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-400">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Cari dokumentasi atau kata kunci..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/80 text-zinc-800 dark:text-zinc-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 shadow-xs transition-all"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="absolute inset-y-0 right-0 pr-3 flex items-center text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 cursor-pointer"
            aria-label="Clear search"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Documents Grid (3 columns x 2 rows on desktop) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
        {paginatedDocs.map((doc) => {
          const isCopied = copiedSlug === doc.slug;

          return (
            <div
              key={doc.slug}
              className="doc-card group flex flex-col justify-between p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#12141c] hover:border-indigo-500/40 dark:hover:border-indigo-500/30 hover:shadow-lg hover:shadow-indigo-500/5 transition-all duration-200"
            >
              {/* Card Top Area */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-semibold uppercase tracking-wider bg-zinc-100 text-zinc-700 dark:bg-zinc-800/80 dark:text-zinc-300">
                    {doc.category || 'Docs'}
                  </span>
                  {doc.version && (
                    <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-mono font-medium bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300 border border-indigo-200/50 dark:border-indigo-800/50">
                      {doc.version}
                    </span>
                  )}
                </div>

                <a
                  href={`#/${doc.slug}`}
                  onClick={(e) => handleOpenDeveloperMode(e, doc.slug)}
                  className="block cursor-pointer focus:outline-none"
                >
                  <h3 className="text-base sm:text-lg font-bold text-zinc-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors leading-snug">
                    {doc.title}
                  </h3>
                </a>

                {doc.description && (
                  <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 line-clamp-2">
                    {doc.description}
                  </p>
                )}
              </div>

              {/* Card Bottom Area & Actions */}
              <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800/80 flex flex-wrap items-center justify-between gap-2 text-xs">
                {/* Date */}
                <div className="flex items-center space-x-1.5 text-zinc-500 dark:text-zinc-400 text-[11px]">
                  <svg className="w-3.5 h-3.5 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span>{doc.date || '-'}</span>
                </div>

                {/* Actions Group */}
                <div className="flex items-center space-x-1.5">
                  {/* Copy User Reading Link Button */}
                  <button
                    type="button"
                    onClick={(e) => handleCopyReadingLink(e, doc.slug)}
                    className={`inline-flex items-center space-x-1 px-2 py-1 rounded-lg text-[11px] font-medium border transition-all cursor-pointer ${
                      isCopied
                        ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700'
                        : 'bg-zinc-50 dark:bg-zinc-800/60 text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 border-zinc-200 dark:border-zinc-700/80'
                    }`}
                    title={isCopied ? 'Link mode baca tersalin ke clipboard!' : 'Salin link User Reading Mode untuk dibagikan'}
                    aria-label={`Salin link mode baca untuk ${doc.title}`}
                  >
                    {isCopied ? (
                      <>
                        <svg className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="font-semibold">Tersalin!</span>
                      </>
                    ) : (
                      <>
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                        </svg>
                        <span className="hidden sm:inline">Salin Link</span>
                      </>
                    )}
                  </button>

                  {/* User Reading Mode Action */}
                  <a
                    href={`#/read/${doc.slug}`}
                    onClick={(e) => handleOpenReadingMode(e, doc.slug)}
                    className="inline-flex items-center space-x-1 px-2 py-1 rounded-lg text-[11px] font-medium bg-zinc-50 dark:bg-zinc-800/60 text-zinc-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-700/80 transition-all cursor-pointer"
                    title="Buka dokumen dalam User Reading Mode (fokus pembaca)"
                    aria-label={`Buka mode baca untuk ${doc.title}`}
                  >
                    <svg className="w-3.5 h-3.5 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                    <span>Mode Baca</span>
                  </a>

                  {/* Developer Mode Action ("Baca") */}
                  <a
                    href={`#/${doc.slug}`}
                    onClick={(e) => handleOpenDeveloperMode(e, doc.slug)}
                    className="font-semibold text-indigo-600 dark:text-indigo-400 flex items-center space-x-0.5 px-1 py-1 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors cursor-pointer text-[11px]"
                    title="Buka dokumen dalam Developer Mode"
                    aria-label={`Buka dokumen ${doc.title}`}
                  >
                    <span>Baca</span>
                    <svg className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredDocs.length === 0 && (
        <div className="text-center py-12 text-zinc-500 dark:text-zinc-400">
          Tidak ada dokumentasi yang cocok dengan pencarian "{searchQuery}".
        </div>
      )}

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
}

function fallbackCopyText(text) {
  const textArea = document.createElement('textarea');
  textArea.value = text;
  textArea.style.position = 'fixed';
  textArea.style.top = '-9999px';
  textArea.style.left = '-9999px';
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  try {
    document.execCommand('copy');
  } catch (err) {
    console.error('Fallback copy error:', err);
  }
  document.body.removeChild(textArea);
}
