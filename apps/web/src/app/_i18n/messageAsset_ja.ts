import type { MessageAsset } from './messageAsset';

export const ja: MessageAsset = {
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
