declare interface Navigator {
  wakeLock?: {
    request(s: string): Promise<WakeLockSentinel>;
  };
}
