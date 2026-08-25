/**
 * Client-Side Router Utility
 * Handles URL slug extraction, history management, and custom navigation events.
 */

export function getCurrentSlug() {
  const hash = window.location.hash.trim();
  if (hash) {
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

  let pathname = window.location.pathname;
  pathname = pathname.replace(/\/index\.html$/i, '');
  const segments = pathname.split('/').filter(Boolean);

  if (segments.length === 0) {
    return '';
  }

  const lastSegment = segments[segments.length - 1];
  if (lastSegment === 'docs' && segments.length === 1) {
    return '';
  }

  return lastSegment;
}

export function navigateTo(slug = '', replace = false) {
  const targetSlug = slug.replace(/^#\/?/, '').replace(/^\/+|\/+$/g, '');
  const newUrl = targetSlug ? `#/${targetSlug}` : window.location.pathname;

  if (replace) {
    window.history.replaceState(null, '', newUrl);
  } else {
    window.history.pushState(null, '', newUrl);
  }

  window.dispatchEvent(new CustomEvent('app:routechange', { detail: { slug: targetSlug } }));
}
