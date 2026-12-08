export const MOTION = {
  duration: {
    instant: 0.12,
    quick: 0.22,
    standard: 0.5,
    editorial: 0.68,
    slow: 0.9,
  },
  ease: {
    out: "power3.out",
    inOut: "power2.inOut",
    bouncy: "back.out(1.45)",
    softBounce: "back.out(1.2)",
    linear: "none",
  },
  stagger: {
    micro: 0.04,
    standard: 0.07,
    cards: 0.085,
    maxTotal: 0.45,
  },
  distance: {
    reveal: 20,
    revealMobile: 12,
    parallaxHero: 10,
    parallaxImage: 7,
  },
  media: {
    desktop: "(min-width: 1024px)",
    tabletUp: "(min-width: 768px)",
    mobile: "(max-width: 1023px)",
    finePointer: "(hover: hover) and (pointer: fine)",
    reducedMotion: "(prefers-reduced-motion: reduce)",
    noReducedMotion: "(prefers-reduced-motion: no-preference)",
  },
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia(MOTION.media.reducedMotion).matches;
}

export function isFinePointer(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia(MOTION.media.finePointer).matches;
}
