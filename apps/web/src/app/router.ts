import {
  createBrowserRouter,
  type LoaderFunctionArgs,
  replace,
} from 'react-router';

import Home from './home';
import { MainView } from './MainView';
import { NotFound } from './NotFound';

function albumRedirectLoader({ params }: LoaderFunctionArgs) {
  return replace(`/view?album=${params.aid}`);
}

function albumTuneRedirectLoader({ params }: LoaderFunctionArgs) {
  return replace(`/view?album=${params.aid}&tune=${params.tud}`);
}

export const router = createBrowserRouter(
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
