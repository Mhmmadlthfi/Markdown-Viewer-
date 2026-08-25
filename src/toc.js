/**
 * Table of Contents (TOC) Module
 * Generates nested TOC navigation from rendered headings with scroll spy and smooth scroll.
 */

export function generateTableOfContents(contentContainer, tocDesktopContainer, tocMobileContainer) {
  if (!contentContainer || (!tocDesktopContainer && !tocMobileContainer)) return;

  // Find all headings H2, H3, H4 inside the content container (H1 is usually document title)
  const headings = Array.from(contentContainer.querySelectorAll('h2, h3, h4'));

  if (headings.length === 0) {
    if (tocDesktopContainer) {
      tocDesktopContainer.closest('aside')?.classList.add('hidden');
    }
    const mobileTocToggle = document.getElementById('mobile-toc-toggle-wrapper');
    if (mobileTocToggle) mobileTocToggle.classList.add('hidden');
    return;
  }

  // Build TOC data structure
  const tocListDesktop = document.createElement('ul');
  tocListDesktop.className = 'space-y-1 text-sm font-medium border-l border-zinc-200 dark:border-zinc-800';

  const tocListMobile = document.createElement('ul');
  tocListMobile.className = 'space-y-2 text-sm font-medium';

  headings.forEach(heading => {
    const id = heading.id;
    const text = heading.innerText.replace(/^#\s*/, '').replace(/#$/, '').trim();
    const level = parseInt(heading.tagName.substring(1), 10);

    // Desktop item
    const liDesktop = document.createElement('li');
    const aDesktop = document.createElement('a');
    aDesktop.href = `#${id}`;
    aDesktop.textContent = text;
    aDesktop.dataset.targetId = id;
    
    // Indentation based on level
    let indentClass = 'pl-4';
    if (level === 3) indentClass = 'pl-7 text-xs';
    if (level === 4) indentClass = 'pl-10 text-xs';

    aDesktop.className = `toc-link block py-1.5 ${indentClass} -ml-[1px] border-l-2 border-transparent text-zinc-600 hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-400 transition-colors truncate`;
    liDesktop.appendChild(aDesktop);
    tocListDesktop.appendChild(liDesktop);

    // Mobile item
    const liMobile = document.createElement('li');
    const aMobile = document.createElement('a');
    aMobile.href = `#${id}`;
    aMobile.textContent = text;
    aMobile.dataset.targetId = id;
    let mobileIndent = 'pl-2';
    if (level === 3) mobileIndent = 'pl-5 text-zinc-500 dark:text-zinc-400';
    if (level === 4) mobileIndent = 'pl-8 text-zinc-500 dark:text-zinc-400';
    aMobile.className = `toc-link block py-1.5 ${mobileIndent} rounded-md text-zinc-700 hover:text-indigo-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:text-indigo-400 dark:hover:bg-zinc-800/60 transition-colors`;
    liMobile.appendChild(aMobile);
    tocListMobile.appendChild(liMobile);

    // Setup smooth scrolling for anchor links
    [aDesktop, aMobile].forEach(a => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        const targetElement = document.getElementById(id);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth' });
          history.pushState(null, '', `#${id}`);
          
          // Close mobile menu if open
          const mobileDrawer = document.getElementById('mobile-toc-drawer');
          if (mobileDrawer && !mobileDrawer.classList.contains('hidden')) {
            mobileDrawer.classList.add('hidden');
          }
        }
      });
    });
  });

  if (tocDesktopContainer) {
    tocDesktopContainer.innerHTML = '';
    tocDesktopContainer.appendChild(tocListDesktop);
  }

  if (tocMobileContainer) {
    tocMobileContainer.innerHTML = '';
    tocMobileContainer.appendChild(tocListMobile);
  }

  // Setup ScrollSpy with IntersectionObserver
  initScrollSpy(headings);
}

function initScrollSpy(headings) {
  if (!('IntersectionObserver' in window)) return;

  const links = document.querySelectorAll('.toc-link');
  let currentActiveId = null;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        currentActiveId = entry.target.id;
        updateActiveLink(currentActiveId, links);
      }
    });
  }, {
    rootMargin: '-80px 0% -65% 0%',
    threshold: 0
  });

  headings.forEach(heading => observer.observe(heading));
}

function updateActiveLink(activeId, links) {
  links.forEach(link => {
    const isMatch = link.dataset.targetId === activeId;
    if (isMatch) {
      link.classList.add('active', 'border-indigo-600', 'text-indigo-600', 'dark:border-indigo-400', 'dark:text-indigo-400', 'font-semibold');
      link.classList.remove('border-transparent', 'text-zinc-600', 'dark:text-zinc-400');
    } else {
      link.classList.remove('active', 'border-indigo-600', 'text-indigo-600', 'dark:border-indigo-400', 'dark:text-indigo-400', 'font-semibold');
      link.classList.add('border-transparent', 'text-zinc-600', 'dark:text-zinc-400');
    }
  });
}
