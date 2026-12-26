import * as React from 'react';
import { useRef, useState } from 'react';
import { useNextScore } from '../../../scripts/scores';
import { useThrottle } from '../../../scripts/_util/hooks';
import { diff, getClientPos } from '../../../scripts/_util/vec2';
import { hideMbTabListPopover } from '../tabbar/MbTabList/MbTabList';

type Props = React.HTMLAttributes<HTMLElement> & { tuneId: string };

export const Swipeable: React.FC<Props> = ({
  children,
  tuneId,
  onScroll,
  ...props
}) => {
  const [start, setStart] = useState<[number, number]>([0, 0]);
  const [lock, setLock] = useState(false);
  const gestureRef = useRef<'none' | 'horizontal' | 'vertical'>('none');
  const openNextScore = useNextScore();

  const touchStart = (e: React.TouchEvent) => {
    gestureRef.current = 'none';
    setStart(getClientPos(e.touches[0]));
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    const [dx, dy] = diff(getClientPos(e.touches[0]), start);
    if (Math.abs(dy) > Math.abs(dx)) {
      gestureRef.current = 'vertical';
    } else if (Math.abs(dx) > Math.abs(dy)) {
      gestureRef.current = 'horizontal';
    }
    handleOverSwipe(e);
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

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    if (gestureRef.current !== 'vertical') {
      hideMbTabListPopover();
    }
    onScroll?.(e);
  };

  return (
    <div
      {...props}
      onTouchStart={touchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={releaseLock}
      onTouchCancel={releaseLock}
      onScroll={handleScroll}
    >
      {children}
    </div>
  );
};
