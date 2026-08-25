import React, { useState } from 'react';
import { Navbar } from './Navbar.jsx';
import { Sidebar } from './Sidebar.jsx';
import { ReadingProgress } from '../ui/ReadingProgress.jsx';
import { BackToTop } from '../ui/BackToTop.jsx';

export function PageLayout({ children, isDocView = false, mode = 'developer', headings = [] }) {
  const [isMobileTocOpen, setIsMobileTocOpen] = useState(false);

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
        <div className="flex justify-center gap-12">
          {/* Main Area */}
          <main className="w-full max-w-3xl min-w-0">{children}</main>

          {/* Table of Contents Sidebar */}
          {isDocView && (
            <Sidebar
              headings={headings}
              isMobileOpen={isMobileTocOpen}
              onCloseMobile={() => setIsMobileTocOpen(false)}
            />
          )}
        </div>
      </div>

      <BackToTop />

      <footer className="mt-auto border-t border-zinc-200/80 dark:border-zinc-800/80 py-6 text-center text-xs text-zinc-500 dark:text-zinc-400">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>© 2026 Mini Markdown Renderer. Multi-document documentation engine in React.</p>
          <p className="text-[11px] text-zinc-400 dark:text-zinc-600">Built with React, Vite, Tailwind CSS &amp; Marked</p>
        </div>
      </footer>
    </div>
  );
}
