import React from 'react';

export function LoadingSkeleton() {
  return (
    <div className="space-y-6 animate-pulse py-4">
      <div className="h-6 bg-zinc-200 dark:bg-zinc-800 rounded-md w-3/4"></div>
      <div className="space-y-3">
        <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded-md w-full"></div>
        <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded-md w-5/6"></div>
        <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded-md w-4/6"></div>
      </div>
      <div className="h-32 bg-zinc-200 dark:bg-zinc-800 rounded-xl w-full"></div>
      <div className="h-6 bg-zinc-200 dark:bg-zinc-800 rounded-md w-1/2"></div>
      <div className="space-y-3">
        <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded-md w-full"></div>
        <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded-md w-3/4"></div>
      </div>
    </div>
  );
}
