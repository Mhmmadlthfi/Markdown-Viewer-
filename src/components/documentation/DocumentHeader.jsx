import React from 'react';
import { calculateReadingTime } from '../../utils/readingTime.js';

export function DocumentHeader({ document: doc, rawMarkdown }) {
  if (!doc) return null;

  const readingStats = calculateReadingTime(rawMarkdown || '');

  return (
    <header className="mb-10 pb-8 border-b border-zinc-200 dark:border-zinc-800 animate-fadeIn">
      <div className="flex items-center space-x-2 mb-3">
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 border border-indigo-200/60 dark:border-indigo-800/60">
          {doc.category || 'Dokumentasi'}
        </span>
        {doc.version && (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700">
            {doc.version}
          </span>
        )}
      </div>

      <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white leading-tight">
        {doc.title}
      </h1>

      {doc.description && (
        <p className="mt-3 text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed font-normal">
          {doc.description}
        </p>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-y-2 gap-x-4 text-xs text-zinc-500 dark:text-zinc-400 font-medium">
        {/* Date */}
        {doc.date && (
          <div className="flex items-center space-x-1.5">
            <svg className="w-4 h-4 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span>{doc.date}</span>
          </div>
        )}

        {doc.date && doc.author && <span className="text-zinc-300 dark:text-zinc-700">•</span>}

        {/* Author */}
        {doc.author && (
          <div className="flex items-center space-x-1.5">
            <svg className="w-4 h-4 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span>{doc.author}</span>
          </div>
        )}

        {(doc.date || doc.author) && <span className="text-zinc-300 dark:text-zinc-700">•</span>}

        {/* Reading Time */}
        <div className="flex items-center space-x-1.5">
          <svg className="w-4 h-4 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{readingStats.text}</span>
        </div>
      </div>
    </header>
  );
}
