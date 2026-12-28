import { useAccount } from '../../_back';
import { useLocale } from '../../_i18n';
import styles from './AccountInfo.module.scss';

export function AccountInfo() {
  const [i18n] = useLocale();
  // const account = useAccount();
  const { signOut, name } = useAccount();

  return (
    <div className={styles.root} hidden={!name}>
      <div className={styles.name}>{name}</div>
      <button
        className={styles.button}
        onClick={() => {
          signOut();
        }}
      >
        {i18n.account.signOut}
      </button>
    </div>
  );
}
