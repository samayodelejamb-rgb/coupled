import { useCallback, useEffect, useState } from 'react';
import type { PcbTheme } from '../three/pcbMaterials';

const STORAGE_KEY = 'coupled-theme';

function readInitialTheme(): PcbTheme {
  if (typeof document === 'undefined') return 'dark';
  // index.html sets data-theme before first paint; trust it.
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}

export function useTheme(): [PcbTheme, () => void] {
  const [theme, setTheme] = useState<PcbTheme>(readInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#111111' : '#E8DEC9');
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Storage can be unavailable (private mode); the theme still applies.
    }
  }, [theme]);

  const toggle = useCallback(
    () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark')),
    []
  );

  return [theme, toggle];
}
