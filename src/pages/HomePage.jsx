import React, { useEffect } from 'react';
import { PageLayout } from '../components/layout/PageLayout.jsx';
import { DocumentList } from '../components/documentation/DocumentList.jsx';

export function HomePage({ documents, siteTitle }) {
  useEffect(() => {
    document.title = `Pusat Dokumentasi | ${siteTitle || 'DocViewer'}`;
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [siteTitle]);

  return (
    <PageLayout layout="wide" isDocView={false}>
      <DocumentList documents={documents} />
    </PageLayout>
  );
}
