import { useEffect, type RefObject } from "react";
import { loadGsap, scheduleScrollTriggerRefresh } from "@/lib/gsap";
import { MOTION } from "@/lib/motion";

export interface UseParallaxOptions {
  triggerRef?: RefObject<HTMLElement | null>;
  amount?: number;
  start?: string;
  end?: string;
  scale?: number;
}

export function useParallax(
  targetRef: RefObject<HTMLElement | null>,
  options: UseParallaxOptions = {},
): void {
  const {
    triggerRef,
    amount = MOTION.distance.parallaxImage,
    start = "top bottom",
    end = "bottom top",
    scale = 1.12,
  } = options;

  useEffect(() => {
    const target = targetRef.current;
    if (!target) return;

    let cancelled = false;
    let revert: (() => void) | null = null;

    loadGsap().then(({ gsap }) => {
      if (cancelled || !targetRef.current) return;

      const el = targetRef.current;
      const trigger = triggerRef?.current ?? el.parentElement ?? el;

      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: MOTION.media.desktop,
          reduceMotion: MOTION.media.reducedMotion,
        },
        (context) => {
          const conditions = context.conditions ?? {
            isDesktop: false,
            reduceMotion: false,
          };
          if (!conditions.isDesktop || conditions.reduceMotion) return;

          gsap.fromTo(
            el,
            { yPercent: -amount, scale },
            {
              yPercent: amount,
              scale,
              ease: MOTION.ease.linear,
              scrollTrigger: {
                trigger,
                start,
                end,
                scrub: true,
              },
            },
          );
        },
      );

      revert = () => mm.revert();
      scheduleScrollTriggerRefresh();
    });

    return () => {
      cancelled = true;
      revert?.();
    };
  }, [targetRef, triggerRef, amount, start, end, scale]);
}
