export type MessageAsset = {
  home: {
    albumList: string;
    about: string;
  };
  newAlbumFromURL: {
    description: string;
    placeholder: string;
    buttonLabel: string;
    invalidFormat: string;
  };
  menu: {
    openOriginal: string;
    closeScore: string;
    toggleTheme: string;
    copyCurrentUrl: string;
    toastCopiedCurrentUrl: string;
  };
  account: {
    signIn: string;
    signOut: string;
  };
};
