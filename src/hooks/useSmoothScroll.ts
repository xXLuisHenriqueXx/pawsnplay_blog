import { useEffect } from "react";
import { initLenis } from "@/lib/lenis";
import { MOTION } from "@/lib/motion";

export function useSmoothScroll(): void {
  useEffect(() => {
    let cleanup: (() => void) | null = null;
    let cancelled = false;
    let idleId: number | null = null;

    const start = () => {
      initLenis().then((dispose) => {
        if (cancelled) {
          dispose();
          return;
        }
        cleanup = dispose;
      });
    };

    const mql = window.matchMedia(MOTION.media.reducedMotion);
    const handleMotionChange = () => {
      cleanup?.();
      cleanup = null;
      if (!mql.matches && !cancelled) {
        start();
      }
    };

    mql.addEventListener("change", handleMotionChange);

    const win = window as Window & {
      requestIdleCallback?: (
        cb: IdleRequestCallback,
        opts?: IdleRequestOptions,
      ) => number;
      cancelIdleCallback?: (handle: number) => void;
    };

    if (typeof win.requestIdleCallback === "function") {
      idleId = win.requestIdleCallback(start, { timeout: 1200 });
    } else {
      idleId = globalThis.setTimeout(start, 200);
    }

    return () => {
      cancelled = true;
      mql.removeEventListener("change", handleMotionChange);
      if (idleId !== null) {
        if (typeof win.cancelIdleCallback === "function") {
          win.cancelIdleCallback(idleId);
        } else {
          globalThis.clearTimeout(idleId);
        }
      }
      cleanup?.();
    };
  }, []);
}
