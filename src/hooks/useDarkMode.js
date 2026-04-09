import { useState, useEffect } from 'react';

export function useDarkMode() {
  const [isDark, setIsDark] = useState(() => {
    try {
      const item = window.localStorage.getItem('theme');
      return item ? item === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch (error) {
      console.warn("Error reading localStorage", error);
      return false;
    }
  });

  useEffect(() => {
    try {
      const root = window.document.documentElement;
      if (isDark) {
        root.classList.add('dark');
        window.localStorage.setItem('theme', 'dark');
      } else {
        root.classList.remove('dark');
        window.localStorage.setItem('theme', 'light');
      }
    } catch (error) {
      console.warn("Error setting theme", error);
    }
  }, [isDark]);

  return [isDark, setIsDark];
}
