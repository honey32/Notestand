import {
  createContext,
  startTransition,
  use,
  useEffect,
  useState,
} from 'react';
import type * as React from 'react';

import type { MessageAsset } from './messageAsset';
import { en } from './messageAsset_en';
import { ja } from './messageAsset_ja';
import { zhCN } from './messageAsset_zh-CN';

const LocaleReadContext = createContext<string | undefined>(undefined);
const LocaleWriteContext = createContext<(s: string) => void>(() => {});

export function useLocale(): [MessageAsset, string] {
  const locale = use(LocaleReadContext);
  if (locale === undefined) return [en, 'en'] as const;
  const asset: MessageAsset =
    {
      ja: ja,
      'zh-CN': zhCN,
    }[locale] ?? en;
  return [asset, locale] as const;
}

type Props = {
  children: React.ReactNode;
};

function initializeLocale(): string {
  try {
    return localStorage.getItem('locale') || 'en';
  } catch {
    return 'en';
  }
}

export const LocaleContextProvider: React.FC<Props> = ({ children }) => {
  const [locale, setLocale] = useState(initializeLocale);

  useEffect(() => {
    document.body.setAttribute('lang', locale);
  }, [locale]);

  const setCurrentLocale = (s: string) => {
    startTransition(() => {
      try {
        localStorage.setItem('locale', s);
      } catch {}
      setLocale(s);
    });
  };

  return (
    <LocaleWriteContext value={setCurrentLocale}>
      <LocaleReadContext value={locale}>{children}</LocaleReadContext>
    </LocaleWriteContext>
  );
};

export function useSetLocale() {
  const setLocale = use(LocaleWriteContext);
  return { setCurrentLocale: setLocale };
}
