import React from 'react';
import { navigateTo } from '../../utils/router.js';

export function NotFound({ slug, onBackHome }) {
  const handleBack = (e) => {
    e.preventDefault();
    if (onBackHome) {
      onBackHome();
    } else {
      navigateTo('');
    }
  };

  return (
    <div className="py-16 text-center max-w-lg mx-auto space-y-6 animate-fadeIn">
      <div className="w-16 h-16 rounded-2xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto shadow-inner">
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>

      <div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white tracking-tight">
          Dokumentasi Tidak Ditemukan
        </h2>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
          Halaman atau slug dokumentasi{' '}
          <code className="px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-pink-600 dark:text-pink-400 font-mono text-xs">
            "{slug}"
          </code>{' '}
          tidak terdaftar di dalam sistem.
        </p>
      </div>

      <div>
        <button
          type="button"
          onClick={handleBack}
          className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-all shadow-md shadow-indigo-500/20 cursor-pointer"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span>Kembali ke Daftar Dokumentasi</span>
        </button>
      </div>
    </div>
  );
}
