import type { MessageAsset } from './messageAsset';

export const en: MessageAsset = {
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
