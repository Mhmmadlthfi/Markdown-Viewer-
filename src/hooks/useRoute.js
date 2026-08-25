import { useState, useEffect, useCallback } from 'react';
import { getCurrentSlug, navigateTo } from '../utils/router.js';

export function useRoute() {
  const [slug, setSlug] = useState(() => getCurrentSlug());

  useEffect(() => {
    const handleRouteChange = () => {
      setSlug(getCurrentSlug());
    };

    window.addEventListener('popstate', handleRouteChange);
    window.addEventListener('hashchange', handleRouteChange);
    window.addEventListener('app:routechange', handleRouteChange);

    return () => {
      window.removeEventListener('popstate', handleRouteChange);
      window.removeEventListener('hashchange', handleRouteChange);
      window.removeEventListener('app:routechange', handleRouteChange);
    };
  }, []);

  const navigate = useCallback((targetSlug, replace = false) => {
    navigateTo(targetSlug, replace);
    setSlug(targetSlug.replace(/^#\/?/, '').replace(/^\/+|\/+$/g, ''));
  }, []);

  return {
    slug,
    isHome: !slug,
    navigate
  };
}
