import * as React from 'react';
import { use, useLayoutEffect, useReducer, useRef } from 'react';
import styles from './PopupMessage.module.scss';

type Props = {
  children: React.ReactNode;
};

//#region ShowPopupMessageContext
type ShowPopupMessageContextValue = {
  showPopupMessage: (msg: string) => void;
};

const ShowPopupMessageContext =
  React.createContext<ShowPopupMessageContextValue>({
    showPopupMessage: () => {},
  });

export function useShowPopupMessage(): ShowPopupMessageContextValue {
  return use(ShowPopupMessageContext);
}
//#endregion

//#region PopupMessageProvider
type PopupState = {
  msg: string;
  showId: number;
};

function popupReducer(state: PopupState, next: string): PopupState {
  return { msg: next, showId: state.showId + 1 };
}

export const PopupMessageProvider: React.FC<Props> = ({ children }) => {
  const [{ msg, showId }, showPopupMessage] = useReducer(popupReducer, {
    msg: '',
    showId: 0,
  });

  return (
    <ShowPopupMessageContext.Provider value={{ showPopupMessage }}>
      {children}
      <PopupMessage msg={msg} showId={showId} />
    </ShowPopupMessageContext.Provider>
  );
};
//#endregion

//#region PopupMessage
class PopupHideTimer {
  #id: ReturnType<typeof setTimeout> | undefined;

  schedule(callback: () => void, ms: number) {
    this.clear();
    this.#id = setTimeout(callback, ms);
  }

  clear() {
    clearTimeout(this.#id);
    this.#id = undefined;
  }
}

const PopupMessage: React.FC<PopupState> = ({ msg, showId }) => {
  const popupRef = useRef<HTMLDivElement>(null);
  const hideTimerRef = useRef(new PopupHideTimer());
  const shownIdRef = useRef(0);

  useLayoutEffect(() => {
    if (showId === 0) return;

    // Activity の再表示で effect が張り直されても、同じ表示要求なら開き直さない
    if (shownIdRef.current === showId) return;
    shownIdRef.current = showId;

    const el = popupRef.current;
    if (!el) return;
    if (!el.matches(':popover-open')) {
      el.showPopover();
    }
    hideTimerRef.current.schedule(() => {
      el.hidePopover();
    }, 500);
  }, [showId]);

  // Activity が hidden になるとき、何もしないと popover は top layer に残ってしまうので、
  // そのときには手動で閉じる。
  useLayoutEffect(() => {
    const el = popupRef.current;
    const hideTimer = hideTimerRef.current;
    return () => {
      hideTimer.clear();
      if (el?.matches(':popover-open')) {
        el.hidePopover();
      }
    };
  }, []);

  return (
    <div ref={popupRef} className={styles.root} popover="manual">
      {msg}
    </div>
  );
};
//#endregion
