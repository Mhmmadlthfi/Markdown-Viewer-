import { useState, useEffect, useCallback } from 'react';
import { getCurrentRoute, navigateTo } from '../utils/router.js';

export function useRoute() {
  const [route, setRoute] = useState(() => getCurrentRoute());

  useEffect(() => {
    const handleRouteChange = () => {
      setRoute(getCurrentRoute());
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

  const navigate = useCallback((target, replace = false) => {
    navigateTo(target, replace);
    setRoute(getCurrentRoute());
  }, []);

  return {
    route,
    slug: route.slug,
    mode: route.mode || 'developer',
    type: route.type,
    isHome: route.type === 'home',
    isAdmin: route.type === 'admin',
    isReadingMode: route.mode === 'reading',
    navigate
  };
}
