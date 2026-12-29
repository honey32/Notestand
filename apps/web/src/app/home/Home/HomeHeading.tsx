import { useLocale } from '#app/_i18n';
import { AccountInfo } from '#app/home/AccountInfo';

import styles from './HomeHeading.module.scss';

export function HomeHeading() {
  const [i18n] = useLocale();
  return (
    <div className={styles.root}>
      <div className={styles.text}>{i18n.home.albumList}</div>
      <div className={styles.account}>
        <AccountInfo />
      </div>
    </div>
  );
}
