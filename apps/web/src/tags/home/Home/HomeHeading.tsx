import { useLocale } from '../../../scripts/i18n';
import { AccountInfo } from '../AccountInfo/AccountInfo';

export function HomeHeading() {
  const [i18n] = useLocale();
  return (
    <div id="home_heading">
      <div id="home_heading_text">{i18n.home.albumList}</div>
      <AccountInfo />
    </div>
  );
}
