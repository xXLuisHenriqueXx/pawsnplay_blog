import type gsapType from "gsap";
import type { ScrollTrigger as ScrollTriggerType } from "gsap/ScrollTrigger";
import { MOTION, prefersReducedMotion } from "./motion";
import { getLenis } from "./lenis";

export interface GsapBundle {
  gsap: typeof gsapType;
  ScrollTrigger: typeof ScrollTriggerType;
}

let bundlePromise: Promise<GsapBundle> | null = null;
let loadedBundle: GsapBundle | null = null;
let refreshTimer: number | null = null;

export function loadGsap(): Promise<GsapBundle> {
  if (loadedBundle) return Promise.resolve(loadedBundle);
  if (bundlePromise) return bundlePromise;

  bundlePromise = Promise.all([
    import("gsap"),
    import("gsap/ScrollTrigger"),
  ]).then(([gsapMod, stMod]) => {
    const gsap = gsapMod.gsap ?? gsapMod.default;
    const ScrollTrigger = stMod.ScrollTrigger ?? stMod.default;

    gsap.registerPlugin(ScrollTrigger);
    gsap.defaults({
      duration: MOTION.duration.standard,
      ease: MOTION.ease.out,
    });

    loadedBundle = { gsap, ScrollTrigger };

    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        scheduleScrollTriggerRefresh();
      });
    }

    return loadedBundle;
  });

  return bundlePromise;
}

export function scheduleScrollTriggerRefresh(): void {
  if (!loadedBundle || typeof window === "undefined") return;
  if (refreshTimer !== null) {
    window.clearTimeout(refreshTimer);
  }
  refreshTimer = window.setTimeout(() => {
    refreshTimer = null;
    if (!loadedBundle) return;
    loadedBundle.ScrollTrigger.sort();
    loadedBundle.ScrollTrigger.refresh();
  }, 120);
}

export function scrollToSection(id: string): void {
  if (typeof document === "undefined") return;
  const target = document.getElementById(id);
  if (!target) return;

  const lenis = getLenis();
  if (lenis && !prefersReducedMotion()) {
    lenis.scrollTo(target, { offset: 0, duration: 1.0 });
    return;
  }

  target.scrollIntoView({
    behavior: prefersReducedMotion() ? "auto" : "smooth",
  });
}
