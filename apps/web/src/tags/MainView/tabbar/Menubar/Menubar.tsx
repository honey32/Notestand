import * as React from 'react';
import { useCallback, useRef } from 'react';
import { DAO } from '../../../../scripts/dao/dao';
import { useLocale } from '../../../../scripts/i18n';
import { useCloseScore } from '../../../../scripts/scores';
import { useQueryParam } from '../../../../scripts/state';
import { useToggleTheme } from '../../../../scripts/theme';
import { activateRipple } from '../../../_commons/ripple';
import { Cross } from '../../../_icon/Cross';
import styles from './Menubar.module.scss';

type Props = {
  menuId: string;
};

/** @public */
export const Menubar: React.FC<Props> = ({ menuId }) => {
  const [i18n] = useLocale();
  const [q] = useQueryParam();
  const state = q.has('score') ? 'Score' : 'Album';
  const itemId = q.get('score') ?? q.get('album');
  const closeScore = useCloseScore();
  const toggleTheme = useToggleTheme();
  const menuRef = useRef<HTMLDivElement>(null);

  const hideMenubar = useCallback(() => {
    menuRef.current?.hidePopover();
  }, []);

  const onOpenScoreFile = useCallback(
    (e: React.MouseEvent) => {
      DAO.openOriginal({ id: itemId });
      activateRipple(e.target as HTMLElement, () => {
        hideMenubar();
      });
    },
    [itemId, hideMenubar]
  );

  function onCloseTab(e: React.MouseEvent) {
    activateRipple(e.target as HTMLElement, () => {
      closeScore(itemId);
    });
  }

  function onCloseMenu(e: React.MouseEvent) {
    activateRipple(e.target as HTMLElement, () => {
      hideMenubar();
    });
  }

  function onToggleTheme(e: React.MouseEvent) {
    activateRipple(e.target as HTMLElement, () => {
      toggleTheme();
    });
  }

  function onCopyCurrentUrl(e: React.MouseEvent) {
    activateRipple(e.target as HTMLElement, () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(document.URL);
        // showToast(i18n.menu.toastCopiedCurrentUrl);
      }
    });
  }

  return (
    <div id={menuId} className={styles.menubar} popover="auto" ref={menuRef}>
      <div className={styles.menu_close_button} onClick={onCloseMenu}>
        <Cross />
      </div>
      <div className={styles.menu_item} onClick={onOpenScoreFile}>
        {i18n.menu.openOriginal}
      </div>
      <div
        className={styles.menu_item}
        hidden={state !== 'Score'}
        onClick={onCloseTab}
      >
        {i18n.menu.closeScore}
      </div>
      <div className={styles.menu_item} onClick={onToggleTheme}>
        {i18n.menu.toggleTheme}
      </div>
      <div className={styles.menu_item} onClick={onCopyCurrentUrl}>
        {i18n.menu.copyCurrentUrl}
      </div>
    </div>
  );
};
