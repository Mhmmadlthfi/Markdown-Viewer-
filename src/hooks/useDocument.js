import { useState, useEffect } from 'react';
import { getManifest } from '../services/manifestService.js';
import { fetchAndRenderDocument } from '../services/documentService.js';
import { docConfig } from '../config.js';

export function useDocument(slug) {
  const [manifest, setManifest] = useState(null);
  const [docMeta, setDocMeta] = useState(null);
  const [html, setHtml] = useState('');
  const [rawMarkdown, setRawMarkdown] = useState('');
  const [headings, setHeadings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [prevDoc, setPrevDoc] = useState(null);
  const [nextDoc, setNextDoc] = useState(null);

  useEffect(() => {
    let isCancelled = false;

    async function load() {
      setLoading(true);
      setError(null);

      try {
        const man = await getManifest();
        if (isCancelled) return;
        setManifest(man);

        // If on homepage (no slug), we don't fetch document content
        if (!slug) {
          setLoading(false);
          setDocMeta(null);
          setHtml('');
          setRawMarkdown('');
          setHeadings([]);
          return;
        }

        const documents = man.documents || [];
        const index = documents.findIndex((d) => d.slug === slug);

        if (index === -1) {
          setError({ type: 'NOT_FOUND', slug });
          setLoading(false);
          return;
        }

        const current = documents[index];
        setDocMeta(current);
        setPrevDoc(index > 0 ? documents[index - 1] : null);
        setNextDoc(index < documents.length - 1 ? documents[index + 1] : null);

        const filePath = current.file || docConfig.markdownFile;
        const result = await fetchAndRenderDocument(filePath);

        if (isCancelled) return;

        setHtml(result.html);
        setRawMarkdown(result.rawMarkdown);
        setHeadings(result.headings);
        setLoading(false);
      } catch (err) {
        if (isCancelled) return;
        console.error('Failed to load document:', err);
        setError({ type: 'FETCH_ERROR', message: err.message });
        setLoading(false);
      }
    }

    load();

    return () => {
      isCancelled = true;
    };
  }, [slug]);

  return {
    manifest,
    allDocs: manifest?.documents || [],
    siteTitle: manifest?.siteTitle || docConfig.brand.name,
    docMeta,
    html,
    rawMarkdown,
    headings,
    loading,
    error,
    prevDoc,
    nextDoc
  };
}
