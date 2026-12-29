import { useCallback, useEffect, useRef, useState } from 'react';
import { IDLE_TIMEOUT_MS, RENEW_EVERY_MS, WARNING_MS } from './sessionConfig';

const ACTIVITY_EVENTS = ['mousemove', 'mousedown', 'keydown', 'touchstart', 'scroll', 'wheel'] as const;

interface Options {
  /** Only runs while someone is signed in. */
  enabled: boolean;
  /** Called when the user has been idle for IDLE_TIMEOUT_MS. */
  onTimeout: () => void;
  /** Called every RENEW_EVERY_MS while the user is active (and when they choose to stay). Omit for sessions with no token. */
  onRenew?: () => void;
}

/** Tracks user activity; returns seconds left when the idle warning is showing, plus a way to stay signed in. */
export function useSessionTimeout({ enabled, onTimeout, onRenew }: Options) {
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null);
  const lastActivity = useRef(Date.now());
  const lastRenew = useRef(Date.now());
  const warning = useRef(false);
  // Always call the latest callbacks without restarting the timer.
  const timeoutCb = useRef(onTimeout);
  const renewCb = useRef(onRenew);
  timeoutCb.current = onTimeout;
  renewCb.current = onRenew;

  const stay = useCallback(() => {
    lastActivity.current = Date.now();
    lastRenew.current = Date.now();
    warning.current = false;
    setSecondsLeft(null);
    renewCb.current?.();
  }, []);

  useEffect(() => {
    if (!enabled) {
      setSecondsLeft(null);
      warning.current = false;
      return;
    }
    lastActivity.current = Date.now();
    lastRenew.current = Date.now();

    // While the warning is up, only the "Stay signed in" button counts as activity.
    const onActivity = () => {
      if (!warning.current) lastActivity.current = Date.now();
    };
    ACTIVITY_EVENTS.forEach((e) => window.addEventListener(e, onActivity, { passive: true }));

    const tick = setInterval(() => {
      const now = Date.now();
      const idle = now - lastActivity.current;

      if (idle >= IDLE_TIMEOUT_MS) {
        warning.current = false;
        setSecondsLeft(null);
        timeoutCb.current();
        return;
      }
      if (idle >= IDLE_TIMEOUT_MS - WARNING_MS) {
        warning.current = true;
        setSecondsLeft(Math.ceil((IDLE_TIMEOUT_MS - idle) / 1000));
        return;
      }
      // Active recently: keep the login token fresh.
      if (now - lastRenew.current >= RENEW_EVERY_MS && idle < RENEW_EVERY_MS) {
        lastRenew.current = now;
        renewCb.current?.();
      }
    }, 1000);

    return () => {
      clearInterval(tick);
      ACTIVITY_EVENTS.forEach((e) => window.removeEventListener(e, onActivity));
    };
  }, [enabled]);

  return { secondsLeft, stay };
}
