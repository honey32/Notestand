import { useLocale } from '../../../scripts/i18n';

export function LinkToAbout() {
  const [i18n] = useLocale();
  return (
    <div id="link_to_about_wrapper">
      <a href="/" id="link_to_about">
        {i18n.home.about}
      </a>
    </div>
  );
}
