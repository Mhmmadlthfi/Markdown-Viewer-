/**
 * Markdown Processing & Rendering Engine
 * Integrates Marked.js, Highlight.js, and DOMPurify with custom extensions for:
 * - Callout alerts ([!NOTE], [!TIP], [!WARNING], [!IMPORTANT], [!CAUTION])
 * - Modern Code Blocks with language badge & copy button
 * - Slugified headings with anchor links
 * - Properly structured responsive tables
 * - Relative image path resolution
 * - Task lists
 */

import { Marked } from 'marked';
import DOMPurify from 'dompurify';
import hljs from 'highlight.js/lib/core';

// Register only requested languages for optimal bundle size (PRD Section 8 & 50)
import php from 'highlight.js/lib/languages/php';
import javascript from 'highlight.js/lib/languages/javascript';
import typescript from 'highlight.js/lib/languages/typescript';
import xml from 'highlight.js/lib/languages/xml'; // handles HTML & XML
import css from 'highlight.js/lib/languages/css';
import sql from 'highlight.js/lib/languages/sql';
import json from 'highlight.js/lib/languages/json';
import bash from 'highlight.js/lib/languages/bash';
import java from 'highlight.js/lib/languages/java';
import python from 'highlight.js/lib/languages/python';
import yaml from 'highlight.js/lib/languages/yaml';
import markdown from 'highlight.js/lib/languages/markdown';

hljs.registerLanguage('php', php);
hljs.registerLanguage('javascript', javascript);
hljs.registerLanguage('js', javascript);
hljs.registerLanguage('typescript', typescript);
hljs.registerLanguage('ts', typescript);
hljs.registerLanguage('html', xml);
hljs.registerLanguage('xml', xml);
hljs.registerLanguage('css', css);
hljs.registerLanguage('sql', sql);
hljs.registerLanguage('json', json);
hljs.registerLanguage('bash', bash);
hljs.registerLanguage('sh', bash);
hljs.registerLanguage('shell', bash);
hljs.registerLanguage('java', java);
hljs.registerLanguage('python', python);
hljs.registerLanguage('py', python);
hljs.registerLanguage('yaml', yaml);
hljs.registerLanguage('yml', yaml);
hljs.registerLanguage('markdown', markdown);
hljs.registerLanguage('md', markdown);

// Setup slug tracking to ensure unique heading IDs
let headingSlugMap = {};

export function resetHeadingSlugs() {
  headingSlugMap = {};
}

function slugify(text) {
  const base = text
    .toLowerCase()
    .trim()
    .replace(/<[^>]*>/g, '') // remove HTML tags
    .replace(/[^\w\s-]/g, '') // remove special characters
    .replace(/[\s_-]+/g, '-') // collapse whitespace and underscores to hyphens
    .replace(/^-+|-+$/g, ''); // remove leading/trailing hyphens

  const slug = base || 'section';
  if (!headingSlugMap[slug]) {
    headingSlugMap[slug] = 1;
    return slug;
  } else {
    headingSlugMap[slug] += 1;
    return `${slug}-${headingSlugMap[slug]}`;
  }
}

// Map callout types to styling and icons
const CALLOUT_TYPES = {
  NOTE: {
    title: 'Note',
    color: 'blue',
    icon: `<svg class="w-5 h-5 text-blue-500 dark:text-blue-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>`,
    borderClass: 'border-l-4 border-blue-500 bg-blue-50/60 dark:bg-blue-950/30 text-blue-900 dark:text-blue-200'
  },
  TIP: {
    title: 'Tip',
    color: 'emerald',
    icon: `<svg class="w-5 h-5 text-emerald-500 dark:text-emerald-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>`,
    borderClass: 'border-l-4 border-emerald-500 bg-emerald-50/60 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200'
  },
  WARNING: {
    title: 'Warning',
    color: 'amber',
    icon: `<svg class="w-5 h-5 text-amber-500 dark:text-amber-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>`,
    borderClass: 'border-l-4 border-amber-500 bg-amber-50/60 dark:bg-amber-950/30 text-amber-900 dark:text-amber-200'
  },
  IMPORTANT: {
    title: 'Important',
    color: 'purple',
    icon: `<svg class="w-5 h-5 text-purple-500 dark:text-purple-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>`,
    borderClass: 'border-l-4 border-purple-500 bg-purple-50/60 dark:bg-purple-950/30 text-purple-900 dark:text-purple-200'
  },
  CAUTION: {
    title: 'Caution',
    color: 'rose',
    icon: `<svg class="w-5 h-5 text-rose-500 dark:text-rose-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" /></svg>`,
    borderClass: 'border-l-4 border-rose-500 bg-rose-50/60 dark:bg-rose-950/30 text-rose-900 dark:text-rose-200'
  }
};

/**
 * Resolves relative asset URLs in markdown (e.g. ./images/pic.png -> ./docs/images/pic.png)
 */
export function resolveImagePath(href, markdownFilePath = './docs/documentation.md') {
  if (!href) return '';
  if (href.startsWith('http://') || href.startsWith('https://') || href.startsWith('data:') || href.startsWith('//')) {
    return href;
  }
  
  if (href.startsWith('/')) {
    return href;
  }

  const cleanMdPath = markdownFilePath.replace(/\\/g, '/');
  const lastSlashIndex = cleanMdPath.lastIndexOf('/');
  const baseDir = lastSlashIndex !== -1 ? cleanMdPath.substring(0, lastSlashIndex + 1) : './';

  let relativeHref = href.replace(/\\/g, '/');
  if (relativeHref.startsWith('./')) {
    relativeHref = relativeHref.substring(2);
  }

  // If baseDir is "./docs/" and relativeHref is "docs/images/...", prevent duplicate docs/
  if (baseDir.endsWith('/docs/') && relativeHref.startsWith('docs/')) {
    return `./${relativeHref}`;
  }

  return `${baseDir}${relativeHref}`;
}

/**
 * Configure Marked instance with custom renderers
 */
export function createMarkdownRenderer(currentMarkdownPath = './docs/documentation.md') {
  const markedInstance = new Marked();

  markedInstance.use({
    renderer: {
      heading({ tokens, depth }) {
        const text = this.parser.parseInline(tokens);
        const slug = slugify(text);

        return `
          <h${depth} id="${slug}" class="group heading-anchor relative flex items-center scroll-mt-24">
            <span class="heading-text">${text}</span>
            <a href="#${slug}" class="heading-anchor-link ml-2 opacity-0 group-hover:opacity-100 focus:opacity-100 text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-opacity" aria-label="Direct link to ${slug}">
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
              </svg>
            </a>
          </h${depth}>
        `;
      },

      code({ text, lang }) {
        const language = (lang || 'text').toLowerCase();
        let highlightedCode = '';

        if (language && hljs.getLanguage(language)) {
          try {
            highlightedCode = hljs.highlight(text, { language }).value;
          } catch (err) {
            highlightedCode = escapeHtml(text);
          }
        } else {
          highlightedCode = escapeHtml(text);
        }

        const displayLang = language === 'text' ? 'CODE' : language.toUpperCase();

        return `
          <div class="code-block-container my-6 rounded-xl overflow-hidden shadow-md border border-zinc-800 bg-[#12131a]">
            <div class="code-header flex items-center justify-between px-4 py-2.5 bg-[#181924] border-b border-zinc-800/80 text-xs font-mono text-zinc-400 select-none">
              <div class="flex items-center space-x-2">
                <span class="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block"></span>
                <span class="w-2.5 h-2.5 rounded-full bg-yellow-500/80 inline-block"></span>
                <span class="w-2.5 h-2.5 rounded-full bg-green-500/80 inline-block"></span>
                <span class="ml-2 font-semibold text-zinc-300">${displayLang}</span>
              </div>
              <button class="copy-code-btn flex items-center space-x-1.5 px-2.5 py-1 rounded-md bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-all text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/50" aria-label="Copy code to clipboard">
                <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>Copy</span>
              </button>
            </div>
            <pre class="p-4 overflow-x-auto text-[13.5px] leading-relaxed font-mono text-zinc-200"><code class="hljs language-${language}">${highlightedCode}</code></pre>
          </div>
        `;
      },

      blockquote({ tokens }) {
        const rawContent = this.parser.parse(tokens);
        
        // Match callout syntax e.g. [!NOTE], [!WARNING], etc.
        const match = rawContent.match(/^<p>\s*\[!(NOTE|TIP|WARNING|IMPORTANT|CAUTION)\](?:\s*<br\s*\/?>)?\s*([\s\S]*?)<\/p>([\s\S]*)$/i);

        if (match) {
          const type = match[1].toUpperCase();
          const firstLine = match[2].trim();
          const restOfContent = match[3] || '';
          const callout = CALLOUT_TYPES[type] || CALLOUT_TYPES.NOTE;

          return `
            <div class="callout-box my-6 p-4 rounded-xl shadow-xs ${callout.borderClass}">
              <div class="flex items-center space-x-2 font-semibold text-sm mb-1.5">
                ${callout.icon}
                <span class="tracking-wide uppercase text-xs">${callout.title}</span>
              </div>
              <div class="callout-body text-sm leading-relaxed ${firstLine ? '' : 'mt-1'}">
                ${firstLine ? `<p>${firstLine}</p>` : ''}
                ${restOfContent}
              </div>
            </div>
          `;
        }

        // Standard blockquote
        return `
          <blockquote class="my-6 pl-4 py-2 border-l-4 border-indigo-500 bg-zinc-50 dark:bg-zinc-900/60 rounded-r-lg text-zinc-700 dark:text-zinc-300 italic">
            ${rawContent}
          </blockquote>
        `;
      },

      table(token) {
        let header = '';
        let cell = '';
        for (let j = 0; j < token.header.length; j++) {
          cell += this.tablecell(token.header[j]);
        }
        header += this.tablerow({ text: cell });

        let body = '';
        for (let j = 0; j < token.rows.length; j++) {
          const row = token.rows[j];
          cell = '';
          for (let k = 0; k < row.length; k++) {
            cell += this.tablecell(row[k]);
          }
          body += this.tablerow({ text: cell });
        }
        if (body) body = `<tbody>${body}</tbody>`;

        return `
          <div class="table-container my-6 overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-xs">
            <table class="w-full text-left text-sm border-collapse">
              <thead class="bg-zinc-100/90 dark:bg-zinc-800/90 text-zinc-900 dark:text-zinc-100 font-semibold border-b border-zinc-200 dark:border-zinc-700">
                ${header}
              </thead>
              ${body}
            </table>
          </div>
        `;
      },

      tablecell(token) {
        const content = this.parser.parseInline(token.tokens);
        const type = token.header ? 'th' : 'td';
        const align = token.align ? ` align="${token.align}" style="text-align: ${token.align};"` : '';
        return `<${type}${align}>${content}</${type}>`;
      },

      tablerow(token) {
        return `<tr>${token.text}</tr>`;
      },

      link({ href, title, tokens }) {
        const text = this.parser.parseInline(tokens);
        const isExternal = href.startsWith('http://') || href.startsWith('https://');
        const targetAttr = isExternal ? 'target="_blank" rel="noopener noreferrer"' : '';
        const titleAttr = title ? `title="${escapeHtml(title)}"` : '';

        return `<a href="${href}" ${titleAttr} ${targetAttr} class="inline-link text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300 underline underline-offset-4 decoration-indigo-300 dark:decoration-indigo-600 font-medium transition-colors">${text}${isExternal ? '<svg class="inline-block w-3 h-3 ml-1 -mt-0.5 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>' : ''}</a>`;
      },

      image(token) {
        const rawHref = token.href || '';
        const resolvedSrc = resolveImagePath(rawHref, currentMarkdownPath);
        const titleAttr = token.title ? `title="${escapeHtml(token.title)}"` : '';
        const altText = token.text || 'Documentation image';
        const altAttr = `alt="${escapeHtml(altText)}"`;

        return `
          <figure class="my-8">
            <div class="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm bg-zinc-100 dark:bg-zinc-900">
              <img src="${resolvedSrc}" ${altAttr} ${titleAttr} loading="lazy" class="w-full h-auto object-cover max-h-[600px] hover:scale-[1.01] transition-transform duration-300 cursor-zoom-in" onclick="window.open('${resolvedSrc}', '_blank')" />
            </div>
            ${token.text ? `<figcaption class="mt-2 text-center text-xs text-zinc-500 dark:text-zinc-400">${escapeHtml(token.text)}</figcaption>` : ''}
          </figure>
        `;
      },

      checkbox({ checked }) {
        return `<input type="checkbox" ${checked ? 'checked=""' : ''} disabled class="task-checkbox mr-2 rounded text-indigo-600 focus:ring-0 cursor-default accent-indigo-600" />`;
      }
    }
  });

  return markedInstance;
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Sanitize rendered HTML using DOMPurify with safe tags & attributes allowed
 */
export function sanitizeHtml(html) {
  return DOMPurify.sanitize(html, {
    ADD_TAGS: ['svg', 'path', 'circle', 'rect', 'line', 'polyline', 'polygon'],
    ADD_ATTR: [
      'target', 'rel', 'loading', 'aria-label', 'aria-hidden', 'viewBox',
      'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'stroke', 'fill',
      'd', 'cx', 'cy', 'r', 'x', 'y', 'width', 'height', 'rx', 'ry', 'onclick', 'style', 'align'
    ]
  });
}

/**
 * Fetch and render markdown from path
 */
export async function loadAndRenderMarkdown(filePath) {
  resetHeadingSlugs();

  const response = await fetch(filePath);
  if (!response.ok) {
    throw new Error(`HTTP error ${response.status}: Unable to load markdown at ${filePath}`);
  }

  const rawMarkdown = await response.text();
  const markedRenderer = createMarkdownRenderer(filePath);
  const rawHtml = markedRenderer.parse(rawMarkdown);
  const cleanHtml = sanitizeHtml(rawHtml);

  return {
    rawMarkdown,
    html: cleanHtml
  };
}
