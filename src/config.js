/**
 * Central Configuration for Mini Markdown Renderer
 * Modify this file to change document source, branding, and feature toggles.
 */
export const docConfig = {
  // Document metadata
  title: 'System Update v2.4.0',
  subtitle: 'Panduan Pembaruan & Dokumentasi Penyesuaian Sistem',
  author: 'Engineering Team',
  date: '25 Agustus 2026',
  version: 'v2.4.0',

  // Source markdown path
  // By default, relative to the app root or public folder
  markdownFile: './docs/documentation.md',

  // Branding
  brand: {
    name: 'DocViewer',
    tagline: 'Mini Markdown Renderer',
    logoText: 'DOCS',
  },

  // Feature toggles
  features: {
    showToc: true,
    showReadingProgress: true,
    showBackToTop: true,
    showReadingTime: true,
    enableCodeCopy: true,
    enableCallouts: true,
    enableHeadingAnchors: true,
  }
};
