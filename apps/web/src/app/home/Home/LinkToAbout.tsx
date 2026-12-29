import { useLocale } from '#app/_i18n';

import styles from './LinkToAbout.module.scss';

export function LinkToAbout() {
  const [i18n] = useLocale();
  return (
    <div className={styles.root}>
      <a href="/">{i18n.home.about}</a>
    </div>
  );
}
