/**
 * Calculate estimated reading time and word count from markdown text.
 * Average reading speed: 200 words per minute.
 */
export function calculateReadingTime(text) {
  if (!text || typeof text !== 'string') {
    return { words: 0, minutes: 1, text: '1 min read' };
  }

  // Strip code blocks and markdown syntax for word count estimation
  const cleanText = text
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`.*?`/g, '')
    .replace(/[#*_[\]()!>-]/g, ' ')
    .trim();

  const words = cleanText.split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 200));

  return {
    words,
    minutes,
    text: `${minutes} min read (${words} kata)`
  };
}
