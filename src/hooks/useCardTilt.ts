import { useEffect, type RefObject } from "react";
import { isFinePointer, prefersReducedMotion } from "@/lib/motion";

export function useCardTilt(
  ref: RefObject<HTMLElement | null>,
  maxDeg = 3,
): void {
  useEffect(() => {
    const el = ref.current;
    if (!el || !isFinePointer() || prefersReducedMotion()) return;

    let rafId: number | null = null;

    const onMove = (e: PointerEvent) => {
      if (prefersReducedMotion()) return;
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      const rotateY = px * maxDeg * 2;
      const rotateX = -py * maxDeg * 2;

      if (rafId !== null) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        el.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
      });
    };

    const onLeave = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      el.style.transform = "";
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);

    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      el.style.transform = "";
    };
  }, [ref, maxDeg]);
}
