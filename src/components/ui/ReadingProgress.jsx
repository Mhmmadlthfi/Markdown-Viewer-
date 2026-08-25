import React, { useState, useEffect } from 'react';

export function ReadingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const docElement = document.documentElement;
      const docBody = document.body;
      const scrollTop = docElement.scrollTop || docBody.scrollTop;
      const scrollHeight = (docElement.scrollHeight || docBody.scrollHeight) - docElement.clientHeight;

      if (scrollHeight > 0) {
        const percentage = Math.min(100, Math.max(0, (scrollTop / scrollHeight) * 100));
        setProgress(percentage);
      } else {
        setProgress(0);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div id="reading-progress-container" className="fixed top-0 left-0 w-full h-[3px] z-50 bg-transparent pointer-events-none">
      <div
        id="reading-progress-bar"
        className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 transition-all duration-75"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
