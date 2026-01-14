import { useState, useEffect } from 'react';
import { ThemeMode } from '@/types';

export const useTheme = () => {
  // Get initial theme from localStorage or prefer-color-scheme
  const getInitialTheme = (): ThemeMode => {
    const savedTheme = localStorage.getItem('theme') as ThemeMode | null;
    
    if (savedTheme && (savedTheme === 'dark' || savedTheme === 'light')) {
      return savedTheme;
    }
    
    // Check system preference
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    
    return 'dark'; // Default to dark theme
  };

  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);

  // Toggle between light and dark themes
  const toggleTheme = () => {
    setTheme(prev => {
      const newTheme = prev === 'dark' ? 'light' : 'dark';
      localStorage.setItem('theme', newTheme);
      return newTheme;
    });
  };

  // Update document with theme changes
  useEffect(() => {
    document.body.className = theme === 'dark' ? '' : 'light';
  }, [theme]);

  return {
    theme,
    toggleTheme
  };
};
