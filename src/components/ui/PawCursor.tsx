import { useEffect, useRef } from "react";
import { PawPrint } from "lucide-react";
import { loadGsap } from "@/lib/gsap";
import { isFinePointer, MOTION, prefersReducedMotion } from "@/lib/motion";

const PawCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cursorRef.current;
    if (!el || !isFinePointer() || prefersReducedMotion()) return;

    let cancelled = false;
    let cleanup: (() => void) | null = null;

    loadGsap().then(({ gsap }) => {
      if (cancelled || !cursorRef.current) return;

      const node = cursorRef.current;
      gsap.set(node, { xPercent: -50, yPercent: -50, opacity: 0, scale: 0.7 });

      const xTo = gsap.quickTo(node, "x", { duration: 0.24, ease: "power3.out" });
      const yTo = gsap.quickTo(node, "y", { duration: 0.24, ease: "power3.out" });

      let visible = false;
      let isInteractive = false;

      const onMove = (e: PointerEvent) => {
        if (prefersReducedMotion()) return;
        xTo(e.clientX + 18);
        yTo(e.clientY + 18);

        const target = e.target as HTMLElement | null;
        const isInput = Boolean(target?.closest("input, textarea, select"));
        const interactive = Boolean(
          !isInput && target?.closest("a, button, [role='button'], [data-cursor='paw']"),
        );

        if (isInput) {
          if (visible) {
            visible = false;
            gsap.to(node, { opacity: 0, scale: 0.6, duration: 0.18, overwrite: "auto" });
          }
          return;
        }

        if (!visible) {
          visible = true;
          gsap.to(node, { opacity: 0.85, scale: 1, duration: 0.2, overwrite: "auto" });
        }

        if (interactive !== isInteractive) {
          isInteractive = interactive;
          gsap.to(node, {
            scale: interactive ? 1.25 : 0.9,
            rotation: interactive ? -14 : 0,
            opacity: interactive ? 1 : 0.65,
            duration: 0.24,
            ease: MOTION.ease.bouncy,
            overwrite: "auto",
          });
        }
      };

      const onLeaveDoc = () => {
        visible = false;
        gsap.to(node, { opacity: 0, scale: 0.6, duration: 0.2, overwrite: "auto" });
      };

      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeaveDoc);

      cleanup = () => {
        window.removeEventListener("pointermove", onMove);
        document.removeEventListener("pointerleave", onLeaveDoc);
      };
    });

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-100 hidden lg:flex size-6 items-center justify-center rounded-full bg-foreground/90 text-background shadow-sm opacity-0 will-change-transform motion-reduce:hidden"
    >
      <PawPrint className="size-3.5 fill-background" />
    </div>
  );
};

export default PawCursor;
