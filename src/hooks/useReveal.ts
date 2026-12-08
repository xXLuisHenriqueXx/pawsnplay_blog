import { useEffect, type RefObject } from "react";
import { loadGsap, scheduleScrollTriggerRefresh } from "@/lib/gsap";
import { MOTION } from "@/lib/motion";

export interface UseRevealOptions {
  selector?: string;
  y?: number;
  stagger?: number;
  duration?: number;
  start?: string;
  ease?: string;
  once?: boolean;
}

export function useReveal(
  containerRef: RefObject<HTMLElement | null>,
  options: UseRevealOptions = {},
): void {
  const {
    selector = "[data-reveal]",
    y = MOTION.distance.reveal,
    stagger = MOTION.stagger.standard,
    duration = MOTION.duration.standard,
    start = "top 88%",
    ease = MOTION.ease.out,
    once = true,
  } = options;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    let revert: (() => void) | null = null;

    loadGsap().then(({ gsap }) => {
      if (cancelled || !containerRef.current) return;

      const root = containerRef.current;
      const targets = Array.from(
        root.querySelectorAll<HTMLElement>(selector),
      );
      if (!targets.length) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: MOTION.media.desktop,
          isMobile: MOTION.media.mobile,
          reduceMotion: MOTION.media.reducedMotion,
        },
        (context) => {
          const conditions = context.conditions ?? {
            isDesktop: true,
            isMobile: false,
            reduceMotion: false,
          };

          const belowFold = targets.filter((el) => {
            const rect = el.getBoundingClientRect();
            return rect.top > window.innerHeight * 0.92;
          });

          if (!belowFold.length) return;

          const effectiveStagger =
            belowFold.length > 1
              ? Math.min(
                  stagger,
                  MOTION.stagger.maxTotal / Math.max(1, belowFold.length - 1),
                )
              : 0;

          if (conditions.reduceMotion) {
            gsap.from(belowFold, {
              opacity: 0,
              duration: 0.3,
              ease: "power1.out",
              stagger: Math.min(effectiveStagger, 0.04),
              clearProps: "opacity",
              scrollTrigger: {
                trigger: root,
                start,
                once,
              },
            });
            return;
          }

          const offsetY = conditions.isMobile
            ? Math.min(y, MOTION.distance.revealMobile)
            : y;

          gsap.from(belowFold, {
            opacity: 0,
            y: offsetY,
            duration,
            ease,
            stagger: effectiveStagger,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: root,
              start,
              once,
            },
          });
        },
        root,
      );

      revert = () => mm.revert();
      scheduleScrollTriggerRefresh();
    });

    return () => {
      cancelled = true;
      revert?.();
    };
  }, [containerRef, selector, y, stagger, duration, start, ease, once]);
}
