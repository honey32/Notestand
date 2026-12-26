/** @public */
export function activateRipple(target: Element, action: () => void) {
  target.setAttribute('data-ripple-active', '');
  setTimeout(() => {
    action();
    target.removeAttribute('data-ripple-active');
  }, 200);
}
