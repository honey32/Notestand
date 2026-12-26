import { useAccount } from '../../../scripts/back/gdrive';
import { useLocale } from '../../../scripts/i18n';
import * as React from 'react';

/** @public */
export const SignInButton: React.FC = () => {
  const [i18n] = useLocale();
  // const account = useAccount();
  const { signIn, name } = useAccount();

  return (
    <div className="signin_button_wrapper" hidden={!!name}>
      <button
        className="signin_button"
        onClick={() => {
          signIn();
        }}
      >
        <img
          src="/image/google_logo_signin.png"
          alt=""
          className="signin_button_icon"
          width="96"
          height="96"
        />
        <div className="signin_button_text">{i18n.account.signIn}</div>
      </button>
    </div>
  );
};
