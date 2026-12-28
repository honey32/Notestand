import { useAccount } from '../../_back';
import { useLocale } from '../../_i18n';
import * as React from 'react';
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
