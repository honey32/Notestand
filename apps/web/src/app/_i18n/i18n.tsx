import { useContext, useEffect, useState, startTransition } from 'react';
import * as React from 'react';

const en = {
  home: {
    albumList: 'Recent Albums',
    about: 'About Notestand',
  },
  newAlbumFromURL: {
    description:
      'Put URL or a part of URL of Google Drive(tm) folder to create a new album.',
    placeholder: 'example: drive.google.com/open?id=<Id Goes Here>',
    buttonLabel: 'Create New Album',
    invalidFormat: 'The format is invalid.',
  },
  menu: {
    openOriginal: 'Open Original',
    closeScore: 'Close This Score',
    toggleTheme: 'Toggle Theme',
    copyCurrentUrl: 'Copy Current URL',
    toastCopiedCurrentUrl: 'Current URL was Copied to Clipboard',
  },
  account: {
    signIn: 'Sign In with Google',
    signOut: 'Sign Out',
  },
};

export type MessageAsset = typeof en;

const ja: MessageAsset = {
  home: {
    albumList: 'アルバム一覧',
    about: 'Notestandについて',
  },
  newAlbumFromURL: {
    description: 'Google DriveのURLまたはその一部からアルバムを作成できます。',
    placeholder: '例: drive.google.com/open?id=<ここにIdが入ります>',
    buttonLabel: 'アルバムを作成',
    invalidFormat: 'フォーマットが不正です。',
  },
  menu: {
    openOriginal: '元ファイルを開く',
    closeScore: '楽譜を閉じる',
    toggleTheme: 'テーマを切り替える',
    copyCurrentUrl: '現在のURLをコピー',
    toastCopiedCurrentUrl: 'URLがクリップボードにコピーされました',
  },
  account: {
    signIn: 'Googleでログイン',
    signOut: 'ログアウト',
  },
};

const zh_s: MessageAsset = {
  home: {
    albumList: '谱册一览表',
    about: '关于Notestand',
  },
  newAlbumFromURL: {
    description: '从Google Drive的URL或URL一部分, 能制作谱册',
    placeholder: '例: drive.google.com/open?id=<这儿Id>',
    buttonLabel: '制作谱册',
    invalidFormat: '格式不正确。',
  },
  menu: {
    openOriginal: '打开原版',
    closeScore: '关这个乐谱',
    toggleTheme: '开关主题',
    copyCurrentUrl: '复写现在的URL',
    toastCopiedCurrentUrl: 'URL到剪贴板复制了',
  },
  account: {
    signIn: '用谷歌注册',
    signOut: '注销',
  },
};

const LocaleReadContext = React.createContext<string | undefined>(undefined);
const LocaleWriteContext = React.createContext<(s: string) => void>((s) => {
  localStorage.setItem('locale', s);
});

export function useLocale(): [MessageAsset, string] {
  const locale = useContext(LocaleReadContext);
  if (locale === undefined) return [en, 'en'] as const;
  const asset: MessageAsset =
    {
      ja: ja,
      'zh-CN': zh_s,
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
    <LocaleWriteContext.Provider value={setCurrentLocale}>
      <LocaleReadContext.Provider value={locale}>
        {children}
      </LocaleReadContext.Provider>
    </LocaleWriteContext.Provider>
  );
};

export function useSetLocale() {
  const setLocale = useContext(LocaleWriteContext);
  return { setCurrentLocale: setLocale };
}
