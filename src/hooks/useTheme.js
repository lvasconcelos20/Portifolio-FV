import { useState, useEffect } from 'react';

const THEME_KEY = 'portfolio-theme';
const THEMES = ['light', 'dark'];

/**
 * Hook de gerenciamento de tema
 */
export function useTheme() {
  const [theme, setTheme] = useState(() => {
    
    const saved = localStorage.getItem(THEME_KEY);
    if (saved && THEMES.includes(saved)) return saved;

   
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  const cycleTheme = () => {
    setTheme((current) => {
      const idx = THEMES.indexOf(current);
      return THEMES[(idx + 1) % THEMES.length];
    });
  };

  const setSpecificTheme = (newTheme) => {
    if (THEMES.includes(newTheme)) setTheme(newTheme);
  };

  return { theme, cycleTheme, setSpecificTheme, themes: THEMES };
}
