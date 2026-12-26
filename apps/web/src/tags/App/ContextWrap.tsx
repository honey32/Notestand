import * as React from 'react';
import { LocaleContextProvider } from '../../scripts/i18n';

type Props = {
  children: React.ReactNode;
};

export const ContextWrap: React.FC<Props> = ({ children }) => {
  return <LocaleContextProvider>{children}</LocaleContextProvider>;
};
