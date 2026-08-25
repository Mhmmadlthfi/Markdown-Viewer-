import './styles.css';
import { docConfig } from './config.js';
import { initTheme } from './theme.js';
import { loadAndRenderMarkdown } from './markdown.js';
import { generateTableOfContents } from './toc.js';
import { initCodeCopy } from './code-copy.js';
import { initProgressAndScroll } from './progress.js';
import { calculateReadingTime } from './reading-time.js';

async function initApp() {
  // 1. Initialize Theme (Light / Dark mode)
  initTheme();

  // 2. Setup Document Metadata & Branding
  setupBrandingAndMeta();

  // 3. Setup Progress Bar & Back-to-Top
  if (docConfig.features.showReadingProgress || docConfig.features.showBackToTop) {
    initProgressAndScroll();
  }

  // 4. Setup Mobile TOC Toggle Drawer
  setupMobileTocDrawer();

  // 5. Load and Render Markdown
  await loadDocument();
}

function setupBrandingAndMeta() {
  // Browser title & description
  document.title = `${docConfig.title} | ${docConfig.brand.name}`;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute('content', docConfig.subtitle || docConfig.title);
  }

  // Navbar brand text
  const brandEl = document.getElementById('navbar-brand-name');
  if (brandEl) brandEl.textContent = docConfig.brand.name;

  const brandTagline = document.getElementById('navbar-brand-tagline');
  if (brandTagline) brandTagline.textContent = docConfig.brand.tagline;

  const brandLogo = document.getElementById('navbar-logo-text');
  if (brandLogo) brandLogo.textContent = docConfig.brand.logoText;

  // Header metadata
  const docTitleEl = document.getElementById('doc-meta-title');
  if (docTitleEl) docTitleEl.textContent = docConfig.title;

  const docSubtitleEl = document.getElementById('doc-meta-subtitle');
  if (docSubtitleEl) docSubtitleEl.textContent = docConfig.subtitle;

  const docAuthorEl = document.getElementById('doc-meta-author');
  if (docAuthorEl) docAuthorEl.textContent = docConfig.author;

  const docDateEl = document.getElementById('doc-meta-date');
  if (docDateEl) docDateEl.textContent = docConfig.date;

  const docVersionEl = document.getElementById('doc-meta-version');
  if (docVersionEl) {
    if (docConfig.version) {
      docVersionEl.textContent = docConfig.version;
      docVersionEl.parentElement.classList.remove('hidden');
    } else {
      docVersionEl.parentElement.classList.add('hidden');
    }
  }
}

async function loadDocument() {
  const contentContainer = document.getElementById('markdown-content');
  const loadingState = document.getElementById('loading-state');
  const errorState = document.getElementById('error-state');
  const errorMessage = document.getElementById('error-message');
  const tocDesktop = document.getElementById('toc-desktop-content');
  const tocMobile = document.getElementById('toc-mobile-content');
  const readingTimeEl = document.getElementById('doc-meta-reading-time');

  try {
    // Show Loading
    loadingState?.classList.remove('hidden');
    errorState?.classList.add('hidden');
    contentContainer.innerHTML = '';

    const { rawMarkdown, html } = await loadAndRenderMarkdown(docConfig.markdownFile);

    // Calculate Reading Time
    if (docConfig.features.showReadingTime && readingTimeEl) {
      const stats = calculateReadingTime(rawMarkdown);
      readingTimeEl.textContent = stats.text;
      readingTimeEl.parentElement.classList.remove('hidden');
    }

    // Insert sanitized HTML
    contentContainer.innerHTML = html;

    // Hide Loading
    loadingState?.classList.add('hidden');

    // Setup Code Copy functionality
    if (docConfig.features.enableCodeCopy) {
      initCodeCopy();
    }

    // Generate Table of Contents
    if (docConfig.features.showToc) {
      generateTableOfContents(contentContainer, tocDesktop, tocMobile);
    }

  } catch (error) {
    console.error('Error rendering markdown documentation:', error);
    loadingState?.classList.add('hidden');
    errorState?.classList.remove('hidden');
    if (errorMessage) {
      errorMessage.textContent = `Gagal memuat dokumen: "${docConfig.markdownFile}". Pastikan file tersedia dan path sudah benar.`;
    }
  }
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
