/**
 * Navigation Components Module
 * Provides Previous/Next pagination, Documentation Hub view, and 404 Not Found UI.
 */

import { navigate } from './router.js';

/**
 * Render Previous / Next navigation buttons for the current document
 */
export function renderPrevNextNav(documents, currentSlug) {
  const currentIndex = documents.findIndex(doc => doc.slug === currentSlug);
  if (currentIndex === -1) return '';

  const prevDoc = currentIndex > 0 ? documents[currentIndex - 1] : null;
  const nextDoc = currentIndex < documents.length - 1 ? documents[currentIndex + 1] : null;

  if (!prevDoc && !nextDoc) return '';

  return `
    <nav class="mt-14 pt-8 border-t border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4" aria-label="Pagination Navigation">
      
      <!-- Previous Button -->
      ${prevDoc ? `
        <a href="#/${prevDoc.slug}" data-nav-link data-slug="${prevDoc.slug}" class="group flex-1 flex flex-col p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 hover:border-indigo-500/50 hover:shadow-md transition-all text-left">
          <span class="text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider flex items-center mb-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
            <svg class="w-3.5 h-3.5 mr-1 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Sebelumnya
          </span>
          <span class="font-bold text-sm text-zinc-800 dark:text-zinc-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-1">
            ${escapeHtml(prevDoc.title)}
          </span>
        </a>
      ` : `<div class="flex-1 hidden sm:block"></div>`}

      <!-- Next Button -->
      ${nextDoc ? `
        <a href="#/${nextDoc.slug}" data-nav-link data-slug="${nextDoc.slug}" class="group flex-1 flex flex-col p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 hover:border-indigo-500/50 hover:shadow-md transition-all text-right">
          <span class="text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider flex items-center justify-end mb-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
            Selanjutnya
            <svg class="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </span>
          <span class="font-bold text-sm text-zinc-800 dark:text-zinc-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-1">
            ${escapeHtml(nextDoc.title)}
          </span>
        </a>
      ` : `<div class="flex-1 hidden sm:block"></div>`}

    </nav>
  `;
}

/**
 * Render Documentation Hub / Index View (Homepage)
 */
export function renderIndexView(manifest) {
  const documents = manifest.documents || [];

  return `
    <div class="py-4 space-y-8 animate-fadeIn">
      
      <!-- Hub Header -->
      <div class="text-center sm:text-left max-w-2xl">
        <div class="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 border border-indigo-200/60 dark:border-indigo-800/60 mb-3">
          Documentation Hub
        </div>
        <h1 class="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white leading-tight">
          Pusat Dokumentasi Sistem
        </h1>
        <p class="mt-3 text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
          Pilih salah satu dokumen di bawah untuk melihat rincian pembaruan, panduan teknis, dan catatan rilis sistem.
        </p>
      </div>

      <!-- Search / Filter Input -->
      <div class="relative max-w-md">
        <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-400">
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <input 
          type="text" 
          id="doc-search-input" 
          placeholder="Cari dokumentasi atau kata kunci..." 
          class="w-full pl-10 pr-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/80 text-zinc-800 dark:text-zinc-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 shadow-xs transition-all"
        />
      </div>

      <!-- Documents Grid -->
      <div id="doc-cards-grid" class="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
        ${documents.map(doc => renderDocCard(doc)).join('')}
      </div>

      ${documents.length === 0 ? `
        <div class="text-center py-12 text-zinc-500 dark:text-zinc-400">
          Belum ada dokumentasi yang terdaftar pada manifest.json.
        </div>
      ` : ''}

    </div>
  `;
}

function renderDocCard(doc) {
  return `
    <a href="#/${doc.slug}" data-nav-link data-slug="${doc.slug}" class="doc-card group flex flex-col justify-between p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#12141c] hover:border-indigo-500/50 dark:hover:border-indigo-500/40 hover:shadow-lg hover:shadow-indigo-500/5 transition-all duration-200">
      <div>
        <div class="flex items-center justify-between gap-2 mb-3">
          <span class="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-semibold uppercase tracking-wider bg-zinc-100 text-zinc-700 dark:bg-zinc-800/80 dark:text-zinc-300">
            ${escapeHtml(doc.category || 'Docs')}
          </span>
          <span class="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-mono font-medium bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300 border border-indigo-200/50 dark:border-indigo-800/50">
            ${escapeHtml(doc.version || 'v1.0.0')}
          </span>
        </div>

        <h3 class="text-lg font-bold text-zinc-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors leading-snug">
          ${escapeHtml(doc.title)}
        </h3>

        <p class="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 line-clamp-2">
          ${escapeHtml(doc.description || '')}
        </p>
      </div>

      <div class="mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
        <div class="flex items-center space-x-1.5">
          <svg class="w-3.5 h-3.5 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span>${escapeHtml(doc.date || '')}</span>
        </div>

        <span class="font-semibold text-indigo-600 dark:text-indigo-400 flex items-center space-x-1 group-hover:translate-x-1 transition-transform">
          <span>Baca</span>
          <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </span>
      </div>
    </a>
  `;
}

/**
 * Render Custom 404 Not Found View
 */
export function renderNotFoundView(slug) {
  return `
    <div class="py-16 text-center max-w-lg mx-auto space-y-6 animate-fadeIn">
      <div class="w-16 h-16 rounded-2xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto shadow-inner">
        <svg class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>

      <div>
        <h2 class="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white tracking-tight">
          Dokumentasi Tidak Ditemukan
        </h2>
        <p class="mt-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
          Halaman atau slug dokumentasi <code class="px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-pink-600 dark:text-pink-400 font-mono text-xs">"${escapeHtml(slug)}"</code> tidak terdaftar di dalam sistem.
        </p>
      </div>

      <div>
        <a href="#/" data-nav-link data-slug="" class="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-all shadow-md shadow-indigo-500/20">
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span>Kembali ke Daftar Dokumentasi</span>
        </a>
      </div>
    </div>
  `;
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
