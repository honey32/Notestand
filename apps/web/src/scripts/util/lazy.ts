/** @public */
export function wait(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, ms);
  });
}

/** @public */
export function waitLowPriority(ms_fallback: number = 4000): Promise<void> {
  return window.requestIdleCallback
    ? new Promise((resolve) => {
        window.requestIdleCallback(() => resolve());
      })
    : wait(ms_fallback);
}

/** @public */
export function run<A>(fn: () => A): A {
  return fn();
}

export function throttled<_Args extends any[], R>(
  fn: (...args: any[]) => R,
  spanMs: number
) {
  const now = () => new Date().getTime();
  const time = now();
  return (...args: any[]): R => {
    if (now() - time > spanMs) {
      return fn(...args);
    }
  };
}
