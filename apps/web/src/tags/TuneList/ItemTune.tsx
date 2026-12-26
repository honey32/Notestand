import * as React from 'react';
import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router';
import { useAtom } from 'jotai';
import { useCurrentAlbumId } from '../../scripts/state';
import { Tune } from '../../scripts/tune';
import { Ctxmenu } from '../Menubar/Ctxmenu';
import { ctxMenuAtom } from '../ctxMenuAtom';

export const ItemTune: React.FC<{ tune: Tune; saveScroll: () => void }> = ({
  tune,
  saveScroll,
}) => {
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
          if (!(target instanceof Element && target.closest('.tune_wrap'))) {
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
    <div className="tune_wrap" ref={ref}>
      <div
        className="tune"
        onClick={() => {
          saveScroll();
          navigate(`/view?score=${tune.id}&album=${albumId}`);
        }}
        onContextMenu={(e) => {
          e.preventDefault();
          openContextMenu(tune.id);
        }}
      >
        <div className="tune_name">{tune.name}</div>
      </div>
      <Ctxmenu item={tune} shown={ctxmenuOpen} />
    </div>
  );
};
