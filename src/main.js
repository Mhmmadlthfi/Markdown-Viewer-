import './styles.css';
import { docConfig } from './config.js';
import { initTheme } from './theme.js';
import { loadAndRenderMarkdown } from './markdown.js';
import { generateTableOfContents } from './toc.js';
import { initCodeCopy } from './code-copy.js';
import { initProgressAndScroll } from './progress.js';
import { calculateReadingTime } from './reading-time.js';
import { fetchManifest, getCurrentSlug, initRouter, navigate, onRouteChange } from './router.js';
import { renderIndexView, renderNotFoundView, renderPrevNextNav } from './navigation.js';

let appManifest = null;

async function initApp() {
  // 1. Initialize Theme (Light / Dark mode)
  initTheme();

  // 2. Setup Progress Bar & Back-to-Top
  if (docConfig.features.showReadingProgress || docConfig.features.showBackToTop) {
    initProgressAndScroll();
  }

  // 3. Setup Mobile TOC Toggle Drawer
  setupMobileTocDrawer();

  // 4. Load Manifest
  appManifest = await fetchManifest();

  // 5. Initialize Router
  initRouter();
  onRouteChange((slug) => {
    handleRoute(slug);
  });

  // 6. Handle Initial Route
  const initialSlug = getCurrentSlug();
  await handleRoute(initialSlug);
}

async function handleRoute(slug) {
  window.scrollTo({ top: 0, behavior: 'instant' });

  const contentContainer = document.getElementById('markdown-content');
  const loadingState = document.getElementById('loading-state');
  const errorState = document.getElementById('error-state');
  const docHeader = document.getElementById('doc-header-metadata');
  const tocSidebar = document.getElementById('toc-sidebar');
  const mobileTocToggle = document.getElementById('mobile-toc-toggle-btn');
  const navBackHomeBtn = document.getElementById('nav-back-home-btn');
  const tocDesktop = document.getElementById('toc-desktop-content');
  const tocMobile = document.getElementById('toc-mobile-content');

  // Reset UI states
  errorState?.classList.add('hidden');
  loadingState?.classList.add('hidden');

  // CASE 1: HOME / DOCUMENTATION HUB INDEX (slug is empty)
  if (!slug) {
    document.title = `Dokumentasi Sistem | ${appManifest.siteTitle || docConfig.brand.name}`;
    navBackHomeBtn?.classList.add('hidden');
    docHeader?.classList.add('hidden');
    tocSidebar?.classList.add('hidden');
    mobileTocToggle?.classList.add('hidden');

    contentContainer.innerHTML = renderIndexView(appManifest);
    setupSearchFilter();
    return;
  }

  // CASE 2: SPECIFIC DOCUMENT
  navBackHomeBtn?.classList.remove('hidden');
  
  const documents = appManifest.documents || [];
  const currentDoc = documents.find(d => d.slug === slug);

  // If document slug not found in manifest
  if (!currentDoc) {
    document.title = `Dokumentasi Tidak Ditemukan | ${appManifest.siteTitle || docConfig.brand.name}`;
    docHeader?.classList.add('hidden');
    tocSidebar?.classList.add('hidden');
    mobileTocToggle?.classList.add('hidden');
    contentContainer.innerHTML = renderNotFoundView(slug);
    return;
  }

  // Found document -> Show metadata and loading
  document.title = `${currentDoc.title} — ${appManifest.siteTitle || docConfig.brand.name}`;
  updateDocHeaderMetadata(currentDoc);
  docHeader?.classList.remove('hidden');
  
  try {
    loadingState?.classList.remove('hidden');
    contentContainer.innerHTML = '';

    const filePath = currentDoc.file || docConfig.markdownFile;
    const { rawMarkdown, html } = await loadAndRenderMarkdown(filePath);

    // Calculate reading time
    if (docConfig.features.showReadingTime) {
      const stats = calculateReadingTime(rawMarkdown);
      const readingTimeEl = document.getElementById('doc-meta-reading-time');
      if (readingTimeEl) readingTimeEl.textContent = stats.text;
    }

    // Insert rendered markdown HTML + Previous/Next Pagination Navigation
    const paginationHtml = renderPrevNextNav(documents, slug);
    contentContainer.innerHTML = `${html}${paginationHtml}`;

    loadingState?.classList.add('hidden');

    // Enable code copy
    if (docConfig.features.enableCodeCopy) {
      initCodeCopy();
    }

    // Generate Table of Contents
    if (docConfig.features.showToc) {
      generateTableOfContents(contentContainer, tocDesktop, tocMobile);
      tocSidebar?.classList.remove('hidden');
      mobileTocToggle?.classList.remove('hidden');
    }

  } catch (error) {
    console.error('Error loading markdown:', error);
    loadingState?.classList.add('hidden');
    errorState?.classList.remove('hidden');
    const errorMessage = document.getElementById('error-message');
    if (errorMessage) {
      errorMessage.textContent = `Gagal memuat file dokumentasi "${currentDoc.file}". Pastikan file tersedia.`;
    }
  }
}

function updateDocHeaderMetadata(doc) {
  const titleEl = document.getElementById('doc-meta-title');
  if (titleEl) titleEl.textContent = doc.title;

  const subtitleEl = document.getElementById('doc-meta-subtitle');
  if (subtitleEl) {
    if (doc.description) {
      subtitleEl.textContent = doc.description;
      subtitleEl.classList.remove('hidden');
    } else {
      subtitleEl.classList.add('hidden');
    }
  }

  const dateEl = document.getElementById('doc-meta-date');
  if (dateEl) dateEl.textContent = doc.date || '-';

  const authorEl = document.getElementById('doc-meta-author');
  if (authorEl) authorEl.textContent = doc.author || docConfig.author;

  const versionEl = document.getElementById('doc-meta-version');
  if (versionEl) {
    if (doc.version) {
      versionEl.textContent = doc.version;
      versionEl.parentElement.classList.remove('hidden');
    } else {
      versionEl.parentElement.classList.add('hidden');
    }
  }
}

function setupSearchFilter() {
  const searchInput = document.getElementById('doc-search-input');
  const cardsGrid = document.getElementById('doc-cards-grid');

  if (!searchInput || !cardsGrid) return;

  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    const cards = cardsGrid.querySelectorAll('.doc-card');

    cards.forEach(card => {
      const text = card.textContent.toLowerCase();
      if (text.includes(query)) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
}

function setupMobileTocDrawer() {
  const toggleBtn = document.getElementById('mobile-toc-toggle-btn');
  const drawer = document.getElementById('mobile-toc-drawer');
  const closeBtn = document.getElementById('mobile-toc-close-btn');
  const backdrop = document.getElementById('mobile-toc-backdrop');

  if (!toggleBtn || !drawer) return;

  const openDrawer = () => drawer.classList.remove('hidden');
  const closeDrawer = () => drawer.classList.add('hidden');

  toggleBtn.addEventListener('click', openDrawer);
  closeBtn?.addEventListener('click', closeDrawer);
  backdrop?.addEventListener('click', closeDrawer);
}

// Initialize on DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
