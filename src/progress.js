/**
 * Reading Progress & Back-to-Top Handler
 */

export function initProgressAndScroll() {
  const progressBar = document.getElementById('reading-progress-bar');
  const backToTopBtn = document.getElementById('back-to-top');

  function handleScroll() {
    const docElement = document.documentElement;
    const docBody = document.body;
    
    const scrollTop = docElement.scrollTop || docBody.scrollTop;
    const scrollHeight = (docElement.scrollHeight || docBody.scrollHeight) - docElement.clientHeight;
    
    // Update progress bar
    if (progressBar && scrollHeight > 0) {
      const scrollPercentage = Math.min(100, Math.max(0, (scrollTop / scrollHeight) * 100));
      progressBar.style.width = `${scrollPercentage}%`;
    }

    // Toggle Back-to-Top button visibility
    if (backToTopBtn) {
      if (scrollTop > 400) {
        backToTopBtn.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
        backToTopBtn.classList.add('opacity-100', 'translate-y-0');
      } else {
        backToTopBtn.classList.add('opacity-0', 'pointer-events-none', 'translate-y-4');
        backToTopBtn.classList.remove('opacity-100', 'translate-y-0');
      }
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
}
