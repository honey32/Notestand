import * as React from 'react';
import { useSetAtom } from 'jotai';
import { Album } from '../../../../scripts/album';
import { DAO } from '../../../../scripts/dao/dao';
import { useLocale } from '../../../../scripts/i18n';
import { Tune } from '../../../../scripts/tune';
import { activateRipple } from '../../../_commons/ripple';
import { Cross } from '../../../_icon/Cross';
import { ctxMenuAtom } from '../../ctxMenuAtom';
import styles from './Ctxmenu.module.scss';

type Props = {
  item: Album | Tune;
  shown: boolean;
};

/** @public */
export const Ctxmenu: React.FC<Props> = ({ item, shown }) => {
  const setContextMenu = useSetAtom(ctxMenuAtom);
  const [i18n] = useLocale();
  const onOpenScoreFile = (e: React.MouseEvent) => {
    DAO.openOriginal(item);
    activateRipple(e.target as HTMLElement, () => {
      // setMenuOpen(false);
    });
  };
  const onCloseCtxMenu = (_e) => {
    setContextMenu(null);
  };
  return (
    <div className={styles.ctxmenu_wrap}>
      {shown ? (
        <>
          <div onClick={onCloseCtxMenu}></div>
          <div className={styles.menu_item} onClick={onOpenScoreFile}>
            {i18n.menu.openOriginal}
          </div>
          <div
            className={`${styles.menu_item} ${styles.menu_item_close}`}
            onClick={onCloseCtxMenu}
          >
            <Cross />
          </div>
        </>
      ) : (
        <></>
      )}
    </div>
  );
};
