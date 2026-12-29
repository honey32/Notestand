import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router/dom';

import { useThemeInitialization } from './_stores';
import { ContextWrap } from './ContextWrap';
import { router } from './router';

const App: React.FC = () => {
  useThemeInitialization();
  return (
    <div>
      <ContextWrap>
        <RouterProvider router={router} />
      </ContextWrap>
    </div>
  );
};

const root = document.getElementById('app_root');
if (root) {
  createRoot(root).render(<App />);
}
