import * as React from 'react';
import { useId } from 'react';
import { useNavigate } from 'react-router';
import { useCurrentAlbumId } from '../../../scripts/state';
import { Tune } from '../../../scripts/tune';
import { Ctxmenu } from '../tabbar';
import styles from './ItemTune.module.scss';

type Props = {
  tune: Tune;
  saveScroll: () => void;
};

export const ItemTune: React.FC<Props> = ({ tune, saveScroll }) => {
  const albumId = useCurrentAlbumId();
  const navigate = useNavigate();
  const menuId = useId();
  const anchorName = `--ctxmenu-tune-list-item-${menuId}`;

  return (
    <div className={styles.tune_wrap} style={{ anchorName }}>
      <div
        className={styles.tune}
        onClick={() => {
          saveScroll();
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
        <div className={styles.tune_name}>{tune.name}</div>
      </div>
      <Ctxmenu item={tune} id={menuId} anchorName={anchorName} />
    </div>
  );
};
