import type LenisType from "lenis";
import { isFinePointer, prefersReducedMotion } from "./motion";
import { loadGsap } from "./gsap";

let activeLenis: LenisType | null = null;

export function getLenis(): LenisType | null {
  return activeLenis;
}

export async function initLenis(): Promise<() => void> {
  if (
    typeof window === "undefined" ||
    prefersReducedMotion() ||
    !isFinePointer()
  ) {
    return () => {};
  }

  const [{ default: Lenis }, { gsap, ScrollTrigger }] = await Promise.all([
    import("lenis"),
    loadGsap(),
  ]);

  if (prefersReducedMotion()) {
    return () => {};
  }

  const lenis = new Lenis({
    duration: 1.05,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.5,
  });

  activeLenis = lenis;

  const onScroll = () => ScrollTrigger.update();
  lenis.on("scroll", onScroll);

  const onTick = (time: number) => {
    lenis.raf(time * 1000);
  };
  gsap.ticker.add(onTick);
  gsap.ticker.lagSmoothing(0);

  return () => {
    gsap.ticker.remove(onTick);
    lenis.off("scroll", onScroll);
    lenis.destroy();
    if (activeLenis === lenis) {
      activeLenis = null;
    }
  };
}
