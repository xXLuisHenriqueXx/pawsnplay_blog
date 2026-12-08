import { useEffect, useRef, useState, type ReactNode } from "react";
import type { AnimationItem } from "lottie-web";
import { prefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

type LottieName = "paw-step" | "adopt-heart" | "tail-wag";

interface Props {
  name: LottieName;
  fallback: ReactNode;
  className?: string;
  loop?: boolean;
  autoplay?: boolean;
  /** Increment to replay a one-shot animation */
  playKey?: number;
  /** Only load when explicitly active (e.g. hover, toggle, modal) */
  loadOnDemand?: boolean;
  active?: boolean;
}

const dataCache = new Map<string, Promise<object>>();

function fetchLottieData(url: string): Promise<object> {
  const existing = dataCache.get(url);
  if (existing) return existing;
  const req = fetch(url).then((res) => {
    if (!res.ok) throw new Error(`Failed to load Lottie: ${url}`);
    return res.json() as Promise<object>;
  });
  dataCache.set(url, req);
  return req;
}

const LottieIcon = ({
  name,
  fallback,
  className,
  loop = false,
  autoplay = true,
  playKey = 0,
  loadOnDemand = false,
  active = true,
}: Props) => {
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const containerRef = useRef<HTMLSpanElement>(null);
  const animRef = useRef<AnimationItem | null>(null);
  const [inView, setInView] = useState<boolean>(false);
  const [ready, setReady] = useState<boolean>(false);
  const shouldLoad = loadOnDemand ? active : inView;

  useEffect(() => {
    if (loadOnDemand || prefersReducedMotion()) return;

    const el = wrapperRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            animRef.current?.play();
          } else if (loop) {
            animRef.current?.pause();
          }
        }
      },
      { rootMargin: "120px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [loadOnDemand, loop]);

  useEffect(() => {
    if (!shouldLoad || prefersReducedMotion()) return;
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    const url = `${import.meta.env.BASE_URL}lottie/${name}.json`;

    Promise.all([
      import("lottie-web/build/player/lottie_light"),
      fetchLottieData(url),
    ])
      .then(([lottieMod, animationData]) => {
        if (cancelled || !containerRef.current) return;
        const lottie = lottieMod.default ?? lottieMod;
        animRef.current?.destroy();
        animRef.current = lottie.loadAnimation({
          container: containerRef.current,
          renderer: "svg",
          loop,
          autoplay,
          animationData,
        });
        setReady(true);
      })
      .catch(() => {
        // Keep static fallback visible if fetch or player fails
      });

    return () => {
      cancelled = true;
      animRef.current?.destroy();
      animRef.current = null;
    };
  }, [shouldLoad, name, loop, autoplay]);

  useEffect(() => {
    if (!ready || !animRef.current || prefersReducedMotion()) return;
    if (playKey > 0) {
      animRef.current.goToAndPlay(0, true);
    }
  }, [playKey, ready]);

  return (
    <span
      ref={wrapperRef}
      aria-hidden="true"
      className={cn(
        "relative inline-flex items-center justify-center shrink-0",
        className,
      )}
    >
      <span
        ref={containerRef}
        className={cn(
          "inline-flex h-full w-full items-center justify-center",
          !ready && "hidden",
        )}
      />
      {!ready && (
        <span className="inline-flex h-full w-full items-center justify-center">
          {fallback}
        </span>
      )}
    </span>
  );
};

export default LottieIcon;
