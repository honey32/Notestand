import * as React from 'react';
import {
  createBrowserRouter,
  replace,
  type LoaderFunctionArgs,
} from 'react-router';
import { RouterProvider } from 'react-router/dom';
import Home from '../home/Home/Home';
import { MainView } from '../MainView/MainView';
import { useThemeInitialization } from '../../scripts/theme';
import { NotFound } from './NotFound';

function albumRedirectLoader({ params }: LoaderFunctionArgs) {
  return replace(`/view?album=${params.aid}`);
}

function albumTuneRedirectLoader({ params }: LoaderFunctionArgs) {
  return replace(`/view?album=${params.aid}&tune=${params.tud}`);
}

const router = createBrowserRouter(
  [
    {
      path: '/albums/:aid/tunes/:tud',
      loader: albumTuneRedirectLoader,
    },
    {
      path: '/albums/:aid',
      loader: albumRedirectLoader,
    },
    {
      path: '/view/*',
      Component: MainView,
    },
    {
      path: '/',
      Component: Home,
    },
    {
      path: '*',
      Component: NotFound,
    },
  ],
  { basename: '/app' }
);

export const AppContents: React.FC = () => {
  useThemeInitialization();
  return <RouterProvider router={router} />;
};
