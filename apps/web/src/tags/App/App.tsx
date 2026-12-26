import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { AppContents } from './AppContents';
import { ContextWrap } from './ContextWrap';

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
