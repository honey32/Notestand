export class PopoverCloseOnScroll {
  #menu: HTMLElement;
  #listenAc = new AbortController();
  #scrollAc: AbortController | null = null;

  constructor(menu: HTMLElement) {
    this.#menu = menu;
    menu.addEventListener(
      'toggle',
      (event) => {
        if (!(event instanceof ToggleEvent)) return;

        if (event.newState === 'open') {
          this.#onOpen();
        } else {
          this.#onClose();
        }
      },
      { signal: this.#listenAc.signal }
    );
  }

  dispose() {
    this.#onClose();
    this.#listenAc.abort();
  }

  #onOpen() {
    this.#scrollAc?.abort();
    this.#scrollAc = new AbortController();
    const menu = this.#menu;
    document.addEventListener(
      'scroll',
      () => {
        if (menu.matches(':popover-open')) {
          menu.hidePopover();
        }
      },
      { capture: true, signal: this.#scrollAc.signal }
    );
  }

  #onClose() {
    this.#scrollAc?.abort();
    this.#scrollAc = null;
  }
}
