import * as React from 'react';
import { createRoot } from 'react-dom/client';
import Home from './home/Home';
import { LocaleContextProvider } from '../scripts/i18n';
import {
  createBrowserRouter,
  Link,
  replace,
  type LoaderFunctionArgs,
} from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { MainView } from './MainView';
import { useThemeInitialization } from '../scripts/theme';

type ContextWrapProps = {
  children: React.ReactNode;
};

const ContextWrap: React.FC<ContextWrapProps> = ({ children }) => {
  return <LocaleContextProvider>{children}</LocaleContextProvider>;
};

function albumRedirectLoader({ params }: LoaderFunctionArgs) {
  return replace(`/view?album=${params.aid}`);
}

function albumTuneRedirectLoader({ params }: LoaderFunctionArgs) {
  return replace(`/view?album=${params.aid}&tune=${params.tud}`);
}

function NotFound() {
  return (
    <div>
      Not Found.
      <Link to="/">Return to Home</Link>
    </div>
  );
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

const AppContents: React.FC = () => {
  useThemeInitialization();
  return <RouterProvider router={router} />;
};

const App: React.FC = () => {
  return (
    <div>
      <ContextWrap>
        <AppContents />
      </ContextWrap>
    </div>
  );
};

const root = document.getElementById('app_root');
if (root) {
  createRoot(root).render(<App />);
}
