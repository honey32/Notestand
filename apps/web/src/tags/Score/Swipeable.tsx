import * as React from 'react';
import { useState } from 'react';
import { useSetAtom } from 'jotai';
import { useNextScore } from '../../scripts/scores';
import { useThrottle } from '../../scripts/util/hooks';
import { diff, getClientPos } from '../../scripts/util/vec2';
import { tabListOpenAtom } from '../MbTabList/MbTabList';

type SwipeableProps = React.HTMLAttributes<HTMLElement> & { tuneId: string };

export const Swipeable: React.FC<SwipeableProps> = ({
  children,
  tuneId,
  ...props
}) => {
  const [start, setStart] = useState<[number, number]>([0, 0]);
  const [lock, setLock] = useState(false);
  const setOpen = useSetAtom(tabListOpenAtom);
  const openNextScore = useNextScore();

  const touchStart = (e: React.TouchEvent) => {
    setOpen(false);
    setStart(getClientPos(e.touches[0]));
  };

  const handleOverSwipe = useThrottle((e: React.TouchEvent) => {
    if (lock) return;
    if (!(e.target instanceof Element)) return;

    const [dx, dy] = diff(getClientPos(e.touches[0]), start);
    const nearVertical = Math.abs(dx / (dy + 0.01)) < 1.0;

    let ward: 'backward' | 'forward';
    if (dy > 40 && nearVertical) {
      ward = 'backward';
    } else if (dy < -40 && nearVertical) {
      ward = 'forward';
    } else {
      return;
    }

    setLock(true);
    e.stopPropagation();
    openNextScore(tuneId, ward);
  }, 100);

  const releaseLock = (e: React.TouchEvent) => {
    e.preventDefault();
    setLock(false);
  };

  return (
    <div
      onTouchStart={touchStart}
      onTouchMove={handleOverSwipe}
      onTouchEnd={releaseLock}
      onTouchCancel={releaseLock}
      {...props}
    >
      {children}
    </div>
  );
};
