import * as React from 'react';
import { useCallback, useRef } from 'react';
import { Album } from '../../../../scripts/album';
import { DAO } from '../../../../scripts/dao';
import { useLocale } from '../../../../scripts/i18n';
import { Tune } from '../../../../scripts/tune';
import { activateRipple } from '../../../_commons/ripple';
import { Cross } from '../../../_icon/Cross';
import { PopoverCloseOnScroll } from './PopoverCloseOnScroll';
import styles from './Ctxmenu.module.scss';

type Props = {
  item: Album | Tune;
  id: string;
  anchorName: string;
};

export const Ctxmenu: React.FC<Props> = ({ item, id, anchorName }) => {
  const [i18n] = useLocale();
  const menuEl = useRef<HTMLDivElement | null>(null);

  const menuRef = useCallback((menu: HTMLDivElement) => {
    menuEl.current = menu;
    const closeOnScroll = new PopoverCloseOnScroll(menu);
    return () => {
      closeOnScroll.dispose();
      menuEl.current = null;
    };
  }, []);

  const hideCtxmenu = () => {
    menuEl.current?.hidePopover();
  };

  const onOpenScoreFile = (e: React.MouseEvent) => {
    DAO.openOriginal(item);
    activateRipple(e.target as HTMLElement, () => {
      hideCtxmenu();
    });
  };

  const onCloseCtxMenu = (e: React.MouseEvent) => {
    activateRipple(e.target as HTMLElement, () => {
      hideCtxmenu();
    });
  };

  return (
    <div
      id={id}
      className={styles.ctxmenu_wrap}
      popover="auto"
      ref={menuRef}
      style={{ positionAnchor: anchorName }}
    >
      <div className={styles.menu_item} onClick={onOpenScoreFile}>
        {i18n.menu.openOriginal}
      </div>
      <div
        className={`${styles.menu_item} ${styles.menu_item_close}`}
        onClick={onCloseCtxMenu}
      >
        <Cross />
      </div>
    </div>
  );
};
