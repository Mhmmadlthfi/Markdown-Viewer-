import React, { useRef } from 'react';

export function MarkdownRenderer({ html }) {
  const containerRef = useRef(null);

  const handleClick = async (e) => {
    // 1. Intercept heading anchor link and in-page hash links (e.g. #heading-id)
    const anchorLink = e.target.closest('.heading-anchor-link, a[href^="#"]');
    if (anchorLink) {
      const href = anchorLink.getAttribute('href');
      // If it is an in-page fragment (starts with # but not #/ which is an SPA route)
      if (href && href.startsWith('#') && !href.startsWith('#/')) {
        e.preventDefault();
        const targetId = href.substring(1);
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth' });
        }
        return;
      }
    }

    // 2. Handle Copy Code button
    const copyBtn = e.target.closest('.copy-code-btn');
    if (!copyBtn) return;

    const container = copyBtn.closest('.code-block-container');
    const codeEl = container?.querySelector('code');
    if (!codeEl) return;

    const codeText = codeEl.innerText;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(codeText);
      } else {
        fallbackCopy(codeText);
      }
      showCopyFeedback(copyBtn);
    } catch (err) {
      console.error('Copy failed:', err);
      fallbackCopy(codeText);
      showCopyFeedback(copyBtn);
    }
  };

  return (
    <article
      ref={containerRef}
      onClick={handleClick}
      className="markdown-content animate-fadeIn"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

function fallbackCopy(text) {
  const textArea = document.createElement('textarea');
  textArea.value = text;
  textArea.style.position = 'fixed';
  textArea.style.top = '-9999px';
  textArea.style.left = '-9999px';
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  try {
    document.execCommand('copy');
  } catch (err) {
    console.error('Fallback copy error:', err);
  }
  document.body.removeChild(textArea);
}

function showCopyFeedback(button) {
  const originalHtml = button.innerHTML;
  const originalAria = button.getAttribute('aria-label') || 'Copy code';

  button.classList.add('copied');
  button.innerHTML = `
    <svg class="w-3.5 h-3.5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
      <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
    </svg>
    <span class="text-emerald-400 font-medium">Copied!</span>
  `;
  button.setAttribute('aria-label', 'Copied to clipboard');

  setTimeout(() => {
    button.classList.remove('copied');
    button.innerHTML = originalHtml;
    button.setAttribute('aria-label', originalAria);
  }, 2000);
}
