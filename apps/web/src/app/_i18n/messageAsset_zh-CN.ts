import type { MessageAsset } from './messageAsset';

export const zhCN: MessageAsset = {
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
