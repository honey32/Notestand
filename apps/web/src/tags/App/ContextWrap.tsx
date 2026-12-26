import * as React from 'react';
import { LocaleContextProvider } from '../../scripts/i18n';

type ContextWrapProps = {
  children: React.ReactNode;
};

export const ContextWrap: React.FC<ContextWrapProps> = ({ children }) => {
  return <LocaleContextProvider>{children}</LocaleContextProvider>;
};
