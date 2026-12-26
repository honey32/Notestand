import { LanguageSelect } from '../LanguageSelect';
import { NewAlbum } from '../NewAlbum';
import { AlbumList } from '../AlbumList';
import { SignInButton } from '../AccountInfo';
import * as React from 'react';
import { HomeHeading } from './HomeHeading';
import { LinkToAbout } from './LinkToAbout';
import styles from './Home.module.scss';

const Home: React.FC = () => {
  return (
    <div className={styles.home}>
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
