import { useLocale, useSetLocale } from '../../../scripts/i18n';
import * as React from 'react';
import styles from './LanguageSelect.module.scss';

type SelectionProps = {
  code: string;
  children: React.ReactNode;
};

export const Selection: React.FC<SelectionProps> = ({ code, children }) => {
  const [, current] = useLocale();
  const { setCurrentLocale } = useSetLocale();
  const active = current === code;

  return (
    <div
      className={styles.selection}
      key={code}
      onClick={() => setCurrentLocale(code)}
      data-active={active}
    >
      {children}
    </div>
  );
};
