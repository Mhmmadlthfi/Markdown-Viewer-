import React from 'react';
import { navigateTo } from '../../utils/router.js';

export function DocumentNavigation({ previous, next, mode = 'developer' }) {
  // In User Reading Mode, hide cross-document pagination completely
  if (mode === 'reading') {
    return null;
  }

  if (!previous && !next) return null;

  const handleNav = (e, slug) => {
    e.preventDefault();
    navigateTo(slug);
  };

  return (
    <nav className="mt-14 pt-8 border-t border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4" aria-label="Pagination Navigation">
      {/* Previous Button */}
      {previous ? (
        <a
          href={`#/${previous.slug}`}
          onClick={(e) => handleNav(e, previous.slug)}
          className="group flex-1 flex flex-col p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 hover:border-indigo-500/50 hover:shadow-md transition-all text-left cursor-pointer"
        >
          <span className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider flex items-center mb-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
            <svg className="w-3.5 h-3.5 mr-1 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Sebelumnya
          </span>
          <span className="font-bold text-sm text-zinc-800 dark:text-zinc-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-1">
            {previous.title}
          </span>
        </a>
      ) : (
        <div className="flex-1 hidden sm:block"></div>
      )}

      {/* Next Button */}
      {next ? (
        <a
          href={`#/${next.slug}`}
          onClick={(e) => handleNav(e, next.slug)}
          className="group flex-1 flex flex-col p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 hover:border-indigo-500/50 hover:shadow-md transition-all text-right cursor-pointer"
        >
          <span className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider flex items-center justify-end mb-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
            Selanjutnya
            <svg className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </span>
          <span className="font-bold text-sm text-zinc-800 dark:text-zinc-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-1">
            {next.title}
          </span>
        </a>
      ) : (
        <div className="flex-1 hidden sm:block"></div>
      )}
    </nav>
  );
}
