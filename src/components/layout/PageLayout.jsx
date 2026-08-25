import React, { useState } from 'react';
import { Navbar } from './Navbar.jsx';
import { Sidebar } from './Sidebar.jsx';
import { ReadingProgress } from '../ui/ReadingProgress.jsx';
import { BackToTop } from '../ui/BackToTop.jsx';

export function PageLayout({
  children,
  layout = 'auto', // 'auto' | 'wide' | 'reading'
  isDocView = false,
  mode = 'developer',
  headings = []
}) {
  const [isMobileTocOpen, setIsMobileTocOpen] = useState(false);
  const isWide = layout === 'wide' || (!isDocView && layout !== 'reading');

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 text-zinc-800 dark:bg-[#0f1117] dark:text-zinc-200 antialiased selection:bg-indigo-500 selection:text-white transition-colors duration-150">
      <ReadingProgress />

      <Navbar
        isDocView={isDocView}
        mode={mode}
        hasHeadings={headings && headings.length > 0}
        onToggleMobileToc={() => setIsMobileTocOpen((prev) => !prev)}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex-1 w-full">
        {isWide ? (
          /* Wide Application Layout for Home and Admin Management */
          <main className="w-full min-w-0">{children}</main>
        ) : (
          /* Narrow Reading Layout with Sidebar for Documentation Page */
          <div className="flex justify-center gap-12">
            <main className="w-full max-w-3xl min-w-0">{children}</main>
            {isDocView && (
              <Sidebar
                headings={headings}
                isMobileOpen={isMobileTocOpen}
                onCloseMobile={() => setIsMobileTocOpen(false)}
              />
            )}
          </div>
        )}
      </div>

      <BackToTop />

      {/* Standardized Application Footer */}
      <footer className="mt-auto border-t border-zinc-200/80 dark:border-zinc-800/80 py-6 text-xs text-zinc-500 dark:text-zinc-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-medium text-zinc-700 dark:text-zinc-300">
            © 2026 Muhammad Lutfi Wahid
          </p>

          <a
            href="https://github.com/Mhmmadlthfi"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-1.5 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors"
            aria-label="GitHub Profile Muhammad Lutfi Wahid"
            title="GitHub @Mhmmadlthfi"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
            <span>Mhmmadlthfi</span>
          </a>
        </div>
      </footer>
    </div>
  );
}
