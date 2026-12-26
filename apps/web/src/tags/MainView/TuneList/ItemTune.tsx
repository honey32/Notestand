import * as React from 'react';
import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router';
import { useAtom } from 'jotai';
import { useCurrentAlbumId } from '../../../scripts/state';
import { Tune } from '../../../scripts/tune';
import { Ctxmenu } from '../tabbar/Menubar/Ctxmenu';
import { ctxMenuAtom } from '../ctxMenuAtom';
import styles from './TuneList.module.scss';

type Props = {
  tune: Tune;
  saveScroll: () => void;
};

export const ItemTune: React.FC<Props> = ({ tune, saveScroll }) => {
  const [contextOpenFor, openContextMenu] = useAtom(ctxMenuAtom);
  const albumId = useCurrentAlbumId();
  const ctxmenuOpen = contextOpenFor === tune.id;
  const navigate = useNavigate();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const listener = (ev: MouseEvent | TouchEvent) => {
      const target = ev.target;
      if (target instanceof Node) {
        if (!ref.current?.contains(target)) {
          if (!(
            target instanceof Element && target.closest('[data-tune-wrap]')
          )) {
            openContextMenu(null);
          }
        }
      }
    };
    if (ctxmenuOpen) {
      window.addEventListener('click', listener);
      window.addEventListener('contextmenu', listener);
      window.addEventListener('touchstart', listener);
    }
    return () => {
      if (ctxmenuOpen) {
        window.removeEventListener('click', listener);
        window.removeEventListener('contextmenu', listener);
        window.removeEventListener('touchstart', listener);
      }
    };
  }, [ctxmenuOpen]);

  return (
    <div className={styles.tune_wrap} data-tune-wrap="" ref={ref}>
      <div
        className={styles.tune}
        onClick={() => {
          saveScroll();
          navigate(`/view?score=${tune.id}&album=${albumId}`);
        }}
        onContextMenu={(e) => {
          e.preventDefault();
          openContextMenu(tune.id);
        }}
      >
        <div className={styles.tune_name}>{tune.name}</div>
      </div>
      <Ctxmenu item={tune} shown={ctxmenuOpen} />
    </div>
  );
};
