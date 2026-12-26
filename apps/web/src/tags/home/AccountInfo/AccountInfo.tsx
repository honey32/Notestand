import { useAccount } from '../../../scripts/back/gdrive';
import { useLocale } from '../../../scripts/i18n';

/** @public */
export function AccountInfo() {
  const [i18n] = useLocale();
  // const account = useAccount();
  const { signOut, name } = useAccount();

  return (
    <div id="account_info" hidden={!name}>
      <div id="account_name">{name}</div>
      <button
        id="account_inout_button"
        onClick={() => {
          signOut();
        }}
      >
        {i18n.account.signOut}
      </button>
    </div>
  );
}
