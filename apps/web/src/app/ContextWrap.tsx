import * as React from 'react';

import { LocaleContextProvider } from './_i18n';
import { ThemeContextProvider } from './_stores';

type Props = {
  children: React.ReactNode;
};

export const ContextWrap: React.FC<Props> = ({ children }) => {
  return (
    <LocaleContextProvider>
      <ThemeContextProvider>{children}</ThemeContextProvider>
    </LocaleContextProvider>
  );
};
