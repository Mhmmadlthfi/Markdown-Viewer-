/**
 * Document Service
 * Fetches raw markdown and renders sanitized HTML with extracted headings.
 */

import { createMarkdownRenderer, sanitizeHtml, resetHeadingSlugs } from '../utils/markdown.js';

export async function fetchAndRenderDocument(filePath) {
  resetHeadingSlugs();
  const collectedHeadings = [];

  const response = await fetch(filePath);
  if (!response.ok) {
    throw new Error(`HTTP error ${response.status}: Unable to load markdown at ${filePath}`);
  }

  const rawMarkdown = await response.text();
  const markedRenderer = createMarkdownRenderer(filePath, collectedHeadings);
  const rawHtml = markedRenderer.parse(rawMarkdown);
  const cleanHtml = sanitizeHtml(rawHtml);

  return {
    rawMarkdown,
    html: cleanHtml,
    headings: collectedHeadings
  };
}
