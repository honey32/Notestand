import * as React from 'react';
import { useId } from 'react';
import { useNavigate } from 'react-router';

import { Tune } from '#app/_models';
import { useCurrentAlbumId } from '#app/_stores';
import { Ctxmenu } from '#app/MainView/tabbar';

import styles from './TuneListItem.module.scss';

type Props = {
  tune: Tune;
};

export const TuneListItem: React.FC<Props> = ({ tune }) => {
  const albumId = useCurrentAlbumId();
  const navigate = useNavigate();
  const menuId = useId();
  const anchorName = `--ctxmenu-tune-list-item-${menuId}`;

  return (
    <div className={styles.root} style={{ anchorName }}>
      <div
        className={styles.item}
        onClick={() => {
          navigate(`/view?score=${tune.id}&album=${albumId}`);
        }}
        onContextMenu={(e) => {
          e.preventDefault();
          const menu = document.getElementById(menuId);
          if (menu instanceof HTMLElement) {
            menu.style.setProperty('--ctxmenu-x', `${e.clientX}px`);
            menu.style.setProperty('--ctxmenu-y', `${e.clientY}px`);
            menu.showPopover({ source: e.currentTarget });
          }
        }}
      >
        <div className={styles.name}>{tune.name}</div>
      </div>
      <Ctxmenu item={tune} id={menuId} anchorName={anchorName} />
    </div>
  );
};
