import * as React from 'react';
import { useCallback, useRef } from 'react';
import { useSetAtom } from 'jotai';
import { Album } from '../scripts/album';
import { DAO } from '../scripts/dao/dao';
import { useLocale } from '../scripts/i18n';
import { useCloseScore } from '../scripts/scores';
import { useQueryParam } from '../scripts/state';
import { useToggleTheme } from '../scripts/theme';
import { Tune } from '../scripts/tune';
import { activateRipple } from './commons/ripple';
import { Cross, Hanburger } from './icon/Icons';
import { ctxMenuAtom } from './ctxMenuAtom';

// React 18 の JSX 型に popover 属性がないため、ref で DOM に付けている。
// TODO: React を上げたら、これらの ref をやめて要素へ popover / popoverTarget を直書きできる。
export const MenuOpenButton: React.FC<{ menuId: string }> = ({ menuId }) => {
  const setInvoker = useCallback(
    (node: HTMLButtonElement | null) => {
      if (!node) return;
      node.setAttribute('popovertarget', menuId);
      node.popoverTargetAction = 'toggle';
    },
    [menuId]
  );

  return (
    <button type="button" className="menu-open-button" ref={setInvoker}>
      <Hanburger />
    </button>
  );
};

export const Menubar: React.FC<{ menuId: string }> = ({ menuId }) => {
  const [i18n] = useLocale();
  const [q] = useQueryParam();
  const state = q.has('score') ? 'Score' : 'Album';
  const itemId = q.get('score') ?? q.get('album');
  const closeScore = useCloseScore();
  const toggleTheme = useToggleTheme();
  const menuRef = useRef<HTMLDivElement>(null);

  const setMenuNode = useCallback((node: HTMLDivElement | null) => {
    menuRef.current = node;
    if (node) node.popover = 'auto';
  }, []);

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
    <div id={menuId} className="menubar" ref={setMenuNode}>
      <div id="menu-close-button" onClick={onCloseMenu}>
        <Cross />
      </div>
      <div className="menu_item" onClick={onOpenScoreFile}>
        {i18n.menu.openOriginal}
      </div>
      <div
        className="menu_item"
        hidden={state !== 'Score'}
        onClick={onCloseTab}
      >
        {i18n.menu.closeScore}
      </div>
      <div className="menu_item" onClick={onToggleTheme}>
        {i18n.menu.toggleTheme}
      </div>
      <div className="menu_item" onClick={onCopyCurrentUrl}>
        {i18n.menu.copyCurrentUrl}
      </div>
    </div>
  );
};

export const Ctxmenu: React.FC<{
  item: Album | Tune;
  shown: boolean;
}> = ({ item, shown }) => {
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
    <div className="ctxmenu_wrap">
      {shown ? (
        <>
          <div className="ctxmenu" onClick={onCloseCtxMenu}></div>
          <div className="menu_item" onClick={onOpenScoreFile}>
            {i18n.menu.openOriginal}
          </div>
          <div className="menu_item menu_item_close" onClick={onCloseCtxMenu}>
            <Cross />
          </div>
        </>
      ) : (
        <></>
      )}
    </div>
  );
};
