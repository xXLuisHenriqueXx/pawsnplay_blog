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
      const html = document.documentElement;

      gsap.set(node, { xPercent: -50, yPercent: -50, opacity: 0, scale: 0.85 });

      const xTo = gsap.quickTo(node, "x", {
        duration: 0.09,
        ease: "power3.out",
      });
      const yTo = gsap.quickTo(node, "y", {
        duration: 0.09,
        ease: "power3.out",
      });

      let visible = false;
      let isInteractive = false;
      let isTextInput = false;

      const showCursor = () => {
        if (!visible) {
          visible = true;
          html.classList.add("has-paw-cursor");
          gsap.to(node, {
            opacity: 1,
            scale: isInteractive ? 1.2 : 1,
            duration: 0.16,
            ease: MOTION.ease.out,
            overwrite: "auto",
          });
        }
      };

      const hideCursor = (removeNativeOverride = false) => {
        if (visible) {
          visible = false;
          gsap.to(node, {
            opacity: 0,
            scale: 0.7,
            duration: 0.14,
            overwrite: "auto",
          });
        }
        if (removeNativeOverride) {
          html.classList.remove("has-paw-cursor");
        }
      };

      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== "mouse" || prefersReducedMotion()) return;

        xTo(e.clientX);
        yTo(e.clientY);

        const target = e.target as HTMLElement | null;
        const inputMatch = Boolean(
          target?.closest("input, textarea, select, [contenteditable='true']"),
        );

        if (inputMatch) {
          if (!isTextInput) {
            isTextInput = true;
            hideCursor(false);
          }
          return;
        }

        if (isTextInput) {
          isTextInput = false;
        }

        showCursor();

        const interactive = Boolean(
          target?.closest("a, button, [role='button'], [data-cursor='paw']"),
        );

        if (interactive !== isInteractive) {
          isInteractive = interactive;
          gsap.to(node, {
            scale: interactive ? 1.22 : 1,
            rotation: interactive ? -14 : 0,
            duration: 0.2,
            ease: interactive ? MOTION.ease.bouncy : MOTION.ease.out,
            overwrite: "auto",
          });
        }
      };

      const onDown = () => {
        if (!visible) return;
        gsap.to(node, {
          scale: 0.85,
          duration: 0.1,
          ease: MOTION.ease.out,
          overwrite: "auto",
        });
      };

      const onUp = () => {
        if (!visible) return;
        gsap.to(node, {
          scale: isInteractive ? 1.22 : 1,
          duration: 0.22,
          ease: MOTION.ease.bouncy,
          overwrite: "auto",
        });
      };

      const onLeaveDoc = () => {
        isInteractive = false;
        isTextInput = false;
        hideCursor(true);
      };

      const mql = window.matchMedia(MOTION.media.reducedMotion);
      const onMotionChange = () => {
        if (mql.matches) {
          hideCursor(true);
        }
      };

      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerdown", onDown, { passive: true });
      window.addEventListener("pointerup", onUp, { passive: true });
      document.addEventListener("pointerleave", onLeaveDoc);
      window.addEventListener("blur", onLeaveDoc);
      mql.addEventListener("change", onMotionChange);

      cleanup = () => {
        html.classList.remove("has-paw-cursor");
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerdown", onDown);
        window.removeEventListener("pointerup", onUp);
        document.removeEventListener("pointerleave", onLeaveDoc);
        window.removeEventListener("blur", onLeaveDoc);
        mql.removeEventListener("change", onMotionChange);
      };
    });

    return () => {
      cancelled = true;
      document.documentElement.classList.remove("has-paw-cursor");
      cleanup?.();
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-100 hidden [@media(hover:hover)_and_(pointer:fine)]:flex size-7 items-center justify-center rounded-full bg-foreground/95 text-background ring-1 ring-background/40 shadow-md opacity-0 will-change-transform motion-reduce:hidden"
    >
      <PawPrint className="size-3.5 fill-background" />
    </div>
  );
};

export default PawCursor;
