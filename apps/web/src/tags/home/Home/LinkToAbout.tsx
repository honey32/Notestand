import { useLocale } from '../../../scripts/i18n';
import styles from './LinkToAbout.module.scss';

export function LinkToAbout() {
  const [i18n] = useLocale();
  return (
    <div className={styles.link_to_about_wrapper}>
      <a href="/">{i18n.home.about}</a>
    </div>
  );
}
