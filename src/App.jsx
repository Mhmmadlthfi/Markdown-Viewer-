import React, { useEffect, useState } from 'react';
import { useRoute } from './hooks/useRoute.js';
import { HomePage } from './pages/HomePage.jsx';
import { DocumentationPage } from './pages/DocumentationPage.jsx';
import { AdminPage } from './pages/AdminPage.jsx';
import { getManifest } from './services/manifestService.js';
import { navigateTo } from './utils/router.js';

export function App() {
  const { slug, mode, isHome, isAdmin } = useRoute();
  const [manifest, setManifest] = useState(null);

  useEffect(() => {
    getManifest().then((data) => setManifest(data));
  }, []);

  // Global click listener for SPA navigation on anchor links with #/ or data-nav-link
  useEffect(() => {
    const handleGlobalClick = (e) => {
      const link = e.target.closest('a[data-nav-link], a[href^="#/"]');
      if (!link) return;

      const href = link.getAttribute('href');
      if (!href) return;

      // In-page heading anchors e.g. #ringkasan-perubahan are handled separately by smooth scroll
      if (href.startsWith('#/') || link.hasAttribute('data-nav-link')) {
        e.preventDefault();
        const targetSlug = link.getAttribute('data-slug') || href.replace(/^#\/?/, '').replace(/^\/+|\/+$/g, '');
        navigateTo(targetSlug);
      }
    };

    document.addEventListener('click', handleGlobalClick);
    return () => {
      document.removeEventListener('click', handleGlobalClick);
    };
  }, []);

  if (isAdmin) {
    return <AdminPage />;
  }

  if (isHome) {
    return <HomePage documents={manifest?.documents || []} siteTitle={manifest?.siteTitle} />;
  }

  return <DocumentationPage key={`${mode}-${slug}`} slug={slug} mode={mode} />;
}
