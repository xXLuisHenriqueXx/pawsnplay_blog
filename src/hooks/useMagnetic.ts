import { useEffect, type RefObject } from "react";
import { loadGsap } from "@/lib/gsap";
import { isFinePointer, MOTION, prefersReducedMotion } from "@/lib/motion";

export function useMagnetic(
  ref: RefObject<HTMLElement | null>,
  strength = 0.2,
  maxOffset = 9,
): void {
  useEffect(() => {
    const el = ref.current;
    if (!el || !isFinePointer() || prefersReducedMotion()) return;

    let cancelled = false;
    let cleanupListeners: (() => void) | null = null;

    loadGsap().then(({ gsap }) => {
      if (cancelled || !ref.current) return;

      const node = ref.current;
      const xTo = gsap.quickTo(node, "x", {
        duration: 0.35,
        ease: MOTION.ease.out,
      });
      const yTo = gsap.quickTo(node, "y", {
        duration: 0.35,
        ease: MOTION.ease.out,
      });

      const onMove = (e: PointerEvent) => {
        if (prefersReducedMotion()) return;
        const rect = node.getBoundingClientRect();
        const relX = e.clientX - (rect.left + rect.width / 2);
        const relY = e.clientY - (rect.top + rect.height / 2);
        const dx = Math.max(-maxOffset, Math.min(maxOffset, relX * strength));
        const dy = Math.max(-maxOffset, Math.min(maxOffset, relY * strength));
        xTo(dx);
        yTo(dy);
      };

      const onLeave = () => {
        gsap.to(node, {
          x: 0,
          y: 0,
          duration: 0.45,
          ease: MOTION.ease.bouncy,
          overwrite: "auto",
          clearProps: "transform",
        });
      };

      node.addEventListener("pointermove", onMove);
      node.addEventListener("pointerleave", onLeave);

      cleanupListeners = () => {
        node.removeEventListener("pointermove", onMove);
        node.removeEventListener("pointerleave", onLeave);
        gsap.set(node, { clearProps: "transform" });
      };
    });

    return () => {
      cancelled = true;
      cleanupListeners?.();
    };
  }, [ref, strength, maxOffset]);
}
