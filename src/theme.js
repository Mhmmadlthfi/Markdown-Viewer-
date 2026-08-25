/**
 * Theme Manager for Light/Dark Mode
 * Supports localStorage persistence and system color scheme preference.
 */

const THEME_STORAGE_KEY = 'docviewer_theme';

export function getPreferredTheme() {
  const storedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  if (storedTheme) {
    return storedTheme;
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function applyTheme(theme) {
  const root = document.documentElement;
  if (theme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
  updateThemeToggleUI(theme);
}

export function setTheme(theme) {
  localStorage.setItem(THEME_STORAGE_KEY, theme);
  applyTheme(theme);
}

export function toggleTheme() {
  const isDark = document.documentElement.classList.contains('dark');
  const newTheme = isDark ? 'light' : 'dark';
  setTheme(newTheme);
  return newTheme;
}

function updateThemeToggleUI(theme) {
  const buttons = document.querySelectorAll('[data-theme-toggle]');
  buttons.forEach(button => {
    button.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
    button.setAttribute('title', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
    
    const lightIcon = button.querySelector('.theme-icon-light');
    const darkIcon = button.querySelector('.theme-icon-dark');
    
    if (lightIcon && darkIcon) {
      if (theme === 'dark') {
        lightIcon.classList.remove('hidden');
        darkIcon.classList.add('hidden');
      } else {
        lightIcon.classList.add('hidden');
        darkIcon.classList.remove('hidden');
      }
    }
  });
}

export function initTheme() {
  const currentTheme = getPreferredTheme();
  applyTheme(currentTheme);

  // Listen for system preference changes if user hasn't manually overridden
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    if (!localStorage.getItem(THEME_STORAGE_KEY)) {
      applyTheme(e.matches ? 'dark' : 'light');
    }
  });

  // Attach click listeners to all toggle buttons
  const buttons = document.querySelectorAll('[data-theme-toggle]');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      toggleTheme();
    });
  });
}
