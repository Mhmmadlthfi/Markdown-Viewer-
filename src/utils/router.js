/**
 * Client-Side Router Utility
 * Handles URL parsing for Developer Mode, User Reading Mode (#/read/:slug),
 * and Local Admin Management (#/admin/documents), history management, and custom navigation events.
 */

export function getCurrentRoute() {
  const hash = window.location.hash.trim();

  // 1. Hash routing: e.g. #/read/slug, #/admin/documents, or #/slug
  if (hash.startsWith('#/')) {
    const rawPath = hash.replace(/^#\/?/, '').split('?')[0].split('#')[0];
    return parsePathToRoute(rawPath);
  }

  // 2. Query param routing
  const urlParams = new URLSearchParams(window.location.search);
  const readParam = urlParams.get('read');
  if (readParam) {
    return {
      type: 'documentation',
      mode: 'reading',
      slug: readParam.replace(/^\/+|\/+$/g, '')
    };
  }
  const docParam = urlParams.get('doc');
  if (docParam) {
    return {
      type: 'documentation',
      mode: 'developer',
      slug: docParam.replace(/^\/+|\/+$/g, '')
    };
  }

  // 3. Pathname routing
  let pathname = window.location.pathname.replace(/\/index\.html$/i, '');
  const segments = pathname.split('/').filter(Boolean);

  if (segments.length === 0) {
    return { type: 'home', mode: 'developer', slug: '' };
  }

  const rawPath = segments.join('/');
  return parsePathToRoute(rawPath);
}

function parsePathToRoute(path) {
  const cleanPath = path.replace(/^\/+|\/+$/g, '');
  if (!cleanPath || cleanPath === 'docs') {
    return { type: 'home', mode: 'developer', slug: '' };
  }

  // Admin Management Mode: /admin or /admin/documents
  if (cleanPath === 'admin' || cleanPath === 'admin/documents' || cleanPath === 'admin/docs') {
    return {
      type: 'admin',
      mode: 'developer',
      slug: ''
    };
  }

  // User Reading Mode: /read/:slug or #/read/:slug
  if (cleanPath.startsWith('read/')) {
    const slug = cleanPath.substring(5).replace(/^\/+|\/+$/g, '');
    return {
      type: 'documentation',
      mode: 'reading',
      slug
    };
  }

  // Normal Developer Mode: /:slug or #/:slug
  const slug = cleanPath.replace(/^docs\//, '');
  return {
    type: 'documentation',
    mode: 'developer',
    slug
  };
}

export function getCurrentSlug() {
  return getCurrentRoute().slug;
}

export function navigateTo(target = '', replace = false) {
  let newUrl = window.location.pathname;

  if (target) {
    const cleanTarget = target.replace(/^#\/?/, '').replace(/^\/+|\/+$/g, '');
    newUrl = `#/${cleanTarget}`;
  }

  if (replace) {
    window.history.replaceState(null, '', newUrl);
  } else {
    window.history.pushState(null, '', newUrl);
  }

  window.dispatchEvent(new CustomEvent('app:routechange', { detail: getCurrentRoute() }));
}

/**
 * Constructs an absolute User Reading Mode URL based on the current deployed base path.
 * Works seamlessly on localhost, subdirectories, GitHub Pages, Netlify, and custom domains.
 */
export function getAbsoluteReadingUrl(slug) {
  const cleanSlug = slug.replace(/^#\/?/, '').replace(/^\/+|\/+$/g, '');
  const origin = window.location.origin;
  let pathname = window.location.pathname.replace(/\/index\.html$/i, '');

  if (!pathname.endsWith('/')) {
    pathname += '/';
  }

  return `${origin}${pathname}#/read/${cleanSlug}`;
}

/**
 * Constructs an absolute Developer Mode URL.
 */
export function getAbsoluteDeveloperUrl(slug) {
  const cleanSlug = slug.replace(/^#\/?/, '').replace(/^\/+|\/+$/g, '');
  const origin = window.location.origin;
  let pathname = window.location.pathname.replace(/\/index\.html$/i, '');

  if (!pathname.endsWith('/')) {
    pathname += '/';
  }

  return `${origin}${pathname}#/${cleanSlug}`;
}
