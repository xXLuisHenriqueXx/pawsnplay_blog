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

      let isInteractive = false;

      const onMove = (e: PointerEvent) => {
        if (prefersReducedMotion()) return;
        xTo(e.clientX + 20);
        yTo(e.clientY + 20);

        const target = e.target as HTMLElement | null;
        const isInput = Boolean(target?.closest("input, textarea, select"));
        const interactive = Boolean(
          !isInput &&
            target?.closest("a, button, [role='button'], [data-cursor='paw']"),
        );

        if (interactive !== isInteractive) {
          isInteractive = interactive;
          gsap.to(node, {
            opacity: interactive ? 0.92 : 0,
            scale: interactive ? 1 : 0.65,
            rotation: interactive ? -12 : 0,
            duration: 0.22,
            ease: interactive ? MOTION.ease.bouncy : MOTION.ease.out,
            overwrite: "auto",
          });
        }
      };

      const onLeaveDoc = () => {
        isInteractive = false;
        gsap.to(node, {
          opacity: 0,
          scale: 0.65,
          duration: 0.18,
          overwrite: "auto",
        });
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
