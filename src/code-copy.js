/**
 * Code Block Copy-to-Clipboard Module
 * Handles clipboard operations and provides visual feedback to users.
 */

export function initCodeCopy() {
  const codeBlocks = document.querySelectorAll('.code-block-container');

  codeBlocks.forEach(container => {
    const copyButton = container.querySelector('.copy-code-btn');
    const codeElement = container.querySelector('code');

    if (!copyButton || !codeElement) return;

    copyButton.addEventListener('click', async () => {
      const codeText = codeElement.innerText;

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(codeText);
        } else {
          // Fallback using textarea execCommand
          fallbackCopyTextToClipboard(codeText);
        }

        showCopySuccess(copyButton);
      } catch (err) {
        console.error('Failed to copy code block:', err);
        fallbackCopyTextToClipboard(codeText);
        showCopySuccess(copyButton);
      }
    });
  });
}

function fallbackCopyTextToClipboard(text) {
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
    console.error('Fallback copy failed', err);
  }

  document.body.removeChild(textArea);
}

function showCopySuccess(button) {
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
