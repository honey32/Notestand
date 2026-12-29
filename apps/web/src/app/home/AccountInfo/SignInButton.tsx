import * as React from 'react';

import { useAccount } from '#app/_back';
import { useLocale } from '#app/_i18n';

import styles from './SignInButton.module.scss';

export const SignInButton: React.FC = () => {
  const [i18n] = useLocale();
  // const account = useAccount();
  const { signIn, name } = useAccount();

  return (
    <div className={styles.root} hidden={!!name}>
      <button
        className={styles.button}
        onClick={() => {
          signIn();
        }}
      >
        <img
          src="/image/google_logo_signin.png"
          alt=""
          className={styles.icon}
          width="96"
          height="96"
        />
        <div className={styles.text}>{i18n.account.signIn}</div>
      </button>
    </div>
  );
};
