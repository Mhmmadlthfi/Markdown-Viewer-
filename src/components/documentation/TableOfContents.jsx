import React, { useState, useEffect } from 'react';

export function TableOfContents({ headings = [], onItemClick, isMobile = false }) {
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    if (!headings || headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-80px 0% -65% 0%',
        threshold: 0
      }
    );

    headings.forEach((heading) => {
      const el = document.getElementById(heading.id);
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
    };
  }, [headings]);

  const handleHeadingClick = (e, id) => {
    e.preventDefault();
    const targetElement = document.getElementById(id);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
      window.history.pushState(null, '', `#${id}`);
      setActiveId(id);
    }
    if (onItemClick) onItemClick();
  };

  if (!headings || headings.length === 0) {
    return null;
  }

  if (isMobile) {
    return (
      <nav className="space-y-1 text-sm font-medium" aria-label="Mobile table of contents">
        {headings.map((heading) => {
          const isActive = activeId === heading.id;
          let indentClass = 'pl-2';
          if (heading.level === 3) indentClass = 'pl-5 text-xs text-zinc-500 dark:text-zinc-400';
          if (heading.level === 4) indentClass = 'pl-8 text-xs text-zinc-500 dark:text-zinc-400';

          return (
            <a
              key={heading.id}
              href={`#${heading.id}`}
              onClick={(e) => handleHeadingClick(e, heading.id)}
              className={`block py-1.5 ${indentClass} rounded-md transition-colors ${
                isActive
                  ? 'bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 font-semibold'
                  : 'text-zinc-700 hover:text-indigo-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:text-indigo-400 dark:hover:bg-zinc-800/60'
              }`}
            >
              {heading.text}
            </a>
          );
        })}
      </nav>
    );
  }

  return (
    <nav className="toc-container" aria-label="Table of contents">
      <ul className="space-y-1 text-sm font-medium border-l border-zinc-200 dark:border-zinc-800">
        {headings.map((heading) => {
          const isActive = activeId === heading.id;
          let indentClass = 'pl-4';
          if (heading.level === 3) indentClass = 'pl-7 text-xs';
          if (heading.level === 4) indentClass = 'pl-10 text-xs';

          return (
            <li key={heading.id}>
              <a
                href={`#${heading.id}`}
                onClick={(e) => handleHeadingClick(e, heading.id)}
                className={`toc-link block py-1.5 ${indentClass} -ml-[1px] border-l-2 transition-colors truncate ${
                  isActive
                    ? 'border-indigo-600 text-indigo-600 dark:border-indigo-400 dark:text-indigo-400 font-semibold'
                    : 'border-transparent text-zinc-600 hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-400'
                }`}
              >
                {heading.text}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
