import * as React from 'react';

import { SignInButton } from '#app/home/AccountInfo';
import { AlbumList } from '#app/home/AlbumList';
import { LanguageSelect } from '#app/home/LanguageSelect';
import { NewAlbum } from '#app/home/NewAlbum';

import { HomeHeading } from './HomeHeading';
import { LinkToAbout } from './LinkToAbout';

import styles from './Home.module.scss';

const Home: React.FC = () => {
  return (
    <div className={styles.root}>
      <HomeHeading />
      <AlbumList />
      <SignInButton />
      <LanguageSelect />
      <NewAlbum />
      <LinkToAbout />
    </div>
  );
};

export default Home;
