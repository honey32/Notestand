import { LanguageSelect } from '../LanguageSelect/LanguageSelect';
import { NewAlbum } from '../NewAlbum/NewAlbum';
import { AlbumList } from '../AlbumList/AlbumList';
import { SignInButton } from '../AccountInfo/SignInButton';
import * as React from 'react';
import { HomeHeading } from './HomeHeading';
import { LinkToAbout } from './LinkToAbout';

const Home: React.FC = () => {
  return (
    <div>
      <HomeHeading />
      <AlbumList />
      <SignInButton />
      <LanguageSelect />
      <NewAlbum />
      <LinkToAbout />
    </div>
  );
};

/** @public */
export default Home;
