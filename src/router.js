/**
 * Client-Side Router for Multi-Document Static Documentation Engine
 * Supports clean URLs, hash fallback, manifest resolution, and history pushState.
 */

let cachedManifest = null;
const listeners = [];

export async function fetchManifest() {
  if (cachedManifest) return cachedManifest;

  try {
    const res = await fetch('./manifest.json');
    if (!res.ok) {
      throw new Error(`Failed to load manifest.json (status: ${res.status})`);
    }
    cachedManifest = await res.json();
    return cachedManifest;
  } catch (err) {
    console.warn('Could not fetch manifest.json, falling back to default manifest', err);
    // Graceful fallback
    cachedManifest = {
      siteTitle: 'DocViewer',
      siteDescription: 'Documentation Engine',
      documents: [
        {
          slug: 'documentation',
          file: './docs/documentation.md',
          title: 'System Documentation',
          description: 'Default documentation',
          date: '2026-08-25',
          version: 'v1.0.0',
          author: 'Engineering Team'
        }
      ]
    };
    return cachedManifest;
  }
}

/**
 * Extracts current document slug from URL:
 * Priority:
 * 1. Hash e.g. #/update-login or #update-login
 * 2. Query param ?doc=update-login
 * 3. Pathname e.g. /update-login, /docs/update-login
 * Returns '' for homepage/index.
 */
export function getCurrentSlug() {
  const hash = window.location.hash.trim();
  if (hash) {
    // If hash is an anchor to an in-page heading like #ringkasan-perubahan, check if it starts with #/
    if (hash.startsWith('#/')) {
      const cleanHash = hash.replace(/^#\/?/, '').split('?')[0].split('#')[0];
      return cleanHash;
    }
  }

  const urlParams = new URLSearchParams(window.location.search);
  const docParam = urlParams.get('doc');
  if (docParam) {
    return docParam.replace(/^\/+|\/+$/g, '');
  }

  // Extract from pathname
  let pathname = window.location.pathname;
  
  // Normalize pathname by stripping index.html or base directory if any
  pathname = pathname.replace(/\/index\.html$/i, '');
  
  // Remove leading and trailing slashes
  const segments = pathname.split('/').filter(Boolean);
  
  if (segments.length === 0) {
    return '';
  }

  // If last segment is a known slug or docs subpath
  const lastSegment = segments[segments.length - 1];
  
  // If the last segment is 'docs' and there are no further segments, return '' (index)
  if (lastSegment === 'docs' && segments.length === 1) {
    return '';
  }

  return lastSegment;
}

/**
 * Navigate to a specific document slug or homepage ('')
 */
export function navigate(slug = '', replace = false) {
  const targetSlug = slug.replace(/^#\/?/, '').replace(/^\/+|\/+$/g, '');
  
  // Build URL: we support both standard path and hash for maximum static host compatibility
  // Use hash routing if running on file:// or preview without server rewrites, or clean hash
  const newUrl = targetSlug ? `#/${targetSlug}` : window.location.pathname;
  
  if (replace) {
    window.history.replaceState(null, '', newUrl);
  } else {
    window.history.pushState(null, '', newUrl);
  }

  notifyRouteChanged();
}

export function onRouteChange(callback) {
  listeners.push(callback);
}

function notifyRouteChanged() {
  const slug = getCurrentSlug();
  listeners.forEach(cb => cb(slug));
}

/**
 * Initialize Router listeners and global link interceptor
 */
export function initRouter() {
  window.addEventListener('popstate', () => {
    notifyRouteChanged();
  });

  window.addEventListener('hashchange', () => {
    // Only notify if hash is a route (#/...)
    if (window.location.hash.startsWith('#/')) {
      notifyRouteChanged();
    }
  });

  // Global click interceptor for SPA navigation
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[data-nav-link], a[href^="#/"]');
    if (!link) return;

    const href = link.getAttribute('href');
    if (!href) return;

    if (href.startsWith('#/')) {
      e.preventDefault();
      const slug = href.replace(/^#\/?/, '');
      navigate(slug);
    } else if (link.hasAttribute('data-nav-link')) {
      e.preventDefault();
      const slug = link.getAttribute('data-slug') || href.replace(/^\/+|\/+$/g, '');
      navigate(slug);
    }
  });
}
