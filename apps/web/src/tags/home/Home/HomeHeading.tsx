import { useLocale } from '../../../scripts/i18n';
import { AccountInfo } from '../AccountInfo/AccountInfo';
import styles from './HomeHeading.module.scss';

export function HomeHeading() {
  const [i18n] = useLocale();
  return (
    <div className={styles.home_heading}>
      <div className={styles.home_heading_text}>{i18n.home.albumList}</div>
      <div className={styles.account_slot}>
        <AccountInfo />
      </div>
    </div>
  );
}
