import { useLocale, useSetLocale } from '../../../scripts/i18n';
import * as React from 'react';
import styles from './LanguageSelect.module.scss';

type Props = {
  code: string;
  children: React.ReactNode;
};

export const Selection: React.FC<Props> = ({ code, children }) => {
  const [, current] = useLocale();
  const { setCurrentLocale } = useSetLocale();
  const active = current === code;

  return (
    <div
      className={styles.selection}
      key={code}
      onClick={() => setCurrentLocale(code)}
      aria-current={active ? 'true' : undefined}
    >
      {children}
    </div>
  );
};
