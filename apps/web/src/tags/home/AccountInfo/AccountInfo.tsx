import { useAccount } from '../../../scripts/back/gdrive';
import { useLocale } from '../../../scripts/i18n';
import styles from './AccountInfo.module.scss';

/** @public */
export function AccountInfo() {
  const [i18n] = useLocale();
  // const account = useAccount();
  const { signOut, name } = useAccount();

  return (
    <div className={styles.account_info} hidden={!name}>
      <div className={styles.account_name}>{name}</div>
      <button
        className={styles.account_inout_button}
        onClick={() => {
          signOut();
        }}
      >
        {i18n.account.signOut}
      </button>
    </div>
  );
}
