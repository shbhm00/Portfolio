/**
 * Theme Context
 *
 * Manages resolved light/dark theme with zero hydration flash (synced with index.html):
 * - Explicit user selection persists in localStorage
 * - Until explicitly set, tracks OS prefers-color-scheme seamlessly
 */

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
  type ReactNode,
} from 'react';
import type { Theme } from '@/types';
import { THEME_STORAGE_KEY, THEME_COLORS } from '@/constants';
import { isBrowser } from '@/utils';

interface ThemeContextValue {
  /** Current resolved theme ('light' or 'dark') */
  theme: Theme;
  /** Toggle between light and dark themes */
  toggleTheme: () => void;
  /** Set a specific theme */
  setTheme: (theme: Theme) => void;
  /** Whether the current theme is dark */
  isDark: boolean;
}

interface ThemeProviderProps {
  children: ReactNode;
  /** Default theme if no preference is stored/detected */
  defaultTheme?: Theme;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

function getInitialTheme(defaultTheme: Theme): Theme {
  if (!isBrowser()) return defaultTheme;

  const stored = localStorage.getItem(THEME_STORAGE_KEY);
  if (stored === 'light' || stored === 'dark') return stored;

  if (window.matchMedia?.('(prefers-color-scheme: light)').matches) {
    return 'light';
  }
  return 'dark';
}

export function ThemeProvider({ children, defaultTheme = 'dark' }: ThemeProviderProps) {
  const [theme, setThemeState] = useState<Theme>(() => getInitialTheme(defaultTheme));

  // Sync resolved theme to DOM class and mobile browser theme-color
  useEffect(() => {
    if (!isBrowser()) return;

    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute(
        'content',
        theme === 'dark' ? THEME_COLORS.dark.background : THEME_COLORS.light.background
      );
    }
  }, [theme]);

  // Listen for OS theme changes when user hasn't explicitly chosen a theme
  useEffect(() => {
    if (!isBrowser() || !window.matchMedia) return;

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const handleChange = (e: MediaQueryListEvent) => {
      const stored = localStorage.getItem(THEME_STORAGE_KEY);
      if (!stored) {
        setThemeState(e.matches ? 'dark' : 'light');
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next: Theme = prev === 'light' ? 'dark' : 'light';
      if (isBrowser()) {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      }
      return next;
    });
  }, []);

  const setTheme = useCallback((newTheme: Theme) => {
    if (isBrowser()) {
      localStorage.setItem(THEME_STORAGE_KEY, newTheme);
    }
    setThemeState(newTheme);
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      toggleTheme,
      setTheme,
      isDark: theme === 'dark',
    }),
    [theme, toggleTheme, setTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);

  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }

  return context;
}
