import { createContext, use, useEffect, useState } from 'react';
import type * as React from 'react';

export type Theme = 'blight' | 'dark' | 'sepia';

const ThemeWriteContext = createContext<() => void>(() => {});

const nextTheme: Record<Theme, Theme> = {
  blight: 'sepia',
  sepia: 'dark',
  dark: 'blight',
};

type Props = {
  children: React.ReactNode;
};

function initializeTheme(): Theme {
  try {
    return (localStorage.getItem('ui-theme') as Theme) || 'blight';
  } catch {
    return 'blight';
  }
}

export const ThemeContextProvider: React.FC<Props> = ({ children }) => {
  const [theme, setTheme] = useState(initializeTheme);

  useEffect(() => {
    document.body.dataset.uitheme = theme;
  }, [theme]);

  const toggleTheme = () => {
    setTheme((cur) => {
      const next = nextTheme[cur];
      try {
        localStorage.setItem('ui-theme', next);
      } catch {}
      return next;
    });
  };

  return <ThemeWriteContext value={toggleTheme}>{children}</ThemeWriteContext>;
};

export function useToggleTheme() {
  return use(ThemeWriteContext);
}
