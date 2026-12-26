export function wait(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, ms);
  });
}

export function waitLowPriority(ms_fallback: number = 4000): Promise<void> {
  return window.requestIdleCallback
    ? new Promise((resolve) => {
        window.requestIdleCallback(() => resolve());
      })
    : wait(ms_fallback);
}

export function run<A>(fn: () => A): A {
  return fn();
}
