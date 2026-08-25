import React from 'react';
import { ThemeToggle } from '../ui/ThemeToggle.jsx';
import { navigateTo } from '../../utils/router.js';
import { docConfig } from '../../config.js';

export function Navbar({ isDocView, mode = 'developer', onToggleMobileToc, hasHeadings }) {
  const isReadingMode = mode === 'reading';
  const isDev = import.meta.env.DEV;

  const handleHomeClick = (e) => {
    e.preventDefault();
    if (!isReadingMode) {
      navigateTo('');
    }
  };

  const handleAdminClick = (e) => {
    e.preventDefault();
    navigateTo('admin/documents');
  };

  const brandContent = (
    <div className="flex items-center space-x-3">
      <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold text-xs shadow-md shadow-indigo-500/20 tracking-wider">
        {docConfig.brand.logoText || 'DOCS'}
      </div>
      <div className="flex flex-col">
        <span className="font-bold text-base tracking-tight text-zinc-900 dark:text-white leading-tight">
          {docConfig.brand.name || 'DocViewer'}
        </span>
        <span className="text-xs text-zinc-500 dark:text-zinc-400 font-normal leading-tight hidden sm:inline">
          {docConfig.brand.tagline || 'Mini Markdown Renderer'}
        </span>
      </div>
    </div>
  );

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/80 dark:bg-[#0f1117]/80 border-b border-zinc-200/80 dark:border-zinc-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo / Home Navigation */}
        {isReadingMode ? (
          <div className="flex items-center space-x-3 select-none" aria-label="Documentation Header">
            {brandContent}
          </div>
        ) : (
          <a
            href="#/"
            onClick={handleHomeClick}
            className="flex items-center space-x-3 group cursor-pointer"
            aria-label="Go to Documentation Hub"
          >
            {brandContent}
          </a>
        )}

        {/* Navbar Actions */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Back to All Docs Button (Visible only in Developer Mode inside a document) */}
          {isDocView && !isReadingMode && (
            <a
              href="#/"
              onClick={handleHomeClick}
              className="px-3 py-1.5 rounded-xl text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200/80 dark:hover:bg-zinc-700 transition-all flex items-center space-x-1.5 border border-zinc-200/60 dark:border-zinc-700/60 cursor-pointer"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span className="hidden sm:inline">Semua Dokumen</span>
              <span className="sm:hidden">Semua</span>
            </a>
          )}

          {/* Local Dev Management Button (Visible only in dev server & developer mode) */}
          {isDev && !isReadingMode && (
            <a
              href="#/admin/documents"
              onClick={handleAdminClick}
              className="px-3 py-1.5 rounded-xl text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200/80 dark:hover:bg-zinc-700 transition-all flex items-center space-x-1.5 border border-zinc-200/60 dark:border-zinc-700/60 cursor-pointer"
              title="Buka Manajemen Dokumentasi Lokal"
            >
              <svg className="w-3.5 h-3.5 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="hidden sm:inline">Kelola Dokumen</span>
            </a>
          )}

          {/* Mobile TOC Button */}
          {isDocView && hasHeadings && (
            <button
              type="button"
              onClick={onToggleMobileToc}
              className="lg:hidden p-2 rounded-xl text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors flex items-center space-x-1.5 text-xs font-medium border border-zinc-200 dark:border-zinc-800 cursor-pointer"
              aria-label="Toggle Table of Contents"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h7" />
              </svg>
              <span className="hidden sm:inline">Daftar Isi</span>
            </button>
          )}

          {/* Theme Toggle */}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
