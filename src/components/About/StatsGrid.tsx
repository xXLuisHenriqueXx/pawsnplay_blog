import { useEffect, useRef } from "react";
import type { AboutStat } from "@/static/data/AboutContent";
import { loadGsap, scheduleScrollTriggerRefresh } from "@/lib/gsap";
import { MOTION } from "@/lib/motion";

interface Props {
  items: AboutStat[];
}

const formatCount = (num: number) =>
  new Intl.NumberFormat("en-US").format(Math.round(num));

const StatsGrid = ({ items }: Props) => {
  const gridRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    let cancelled = false;
    let revert: (() => void) | null = null;

    loadGsap().then(({ gsap }) => {
      if (cancelled || !gridRef.current) return;

      const root = gridRef.current;
      const valueNodes = Array.from(
        root.querySelectorAll<HTMLElement>("[data-stat-value]"),
      );
      if (!valueNodes.length) return;

      const mm = gsap.matchMedia();

      mm.add(
        { reduceMotion: MOTION.media.reducedMotion },
        (context) => {
          if (context.conditions?.reduceMotion) return;

          valueNodes.forEach((node, idx) => {
            const target = Number(node.dataset.statValue ?? "0");
            const suffix = node.dataset.statSuffix ?? "";
            const counter = { val: 0 };

            gsap.to(counter, {
              val: target,
              duration: 1.15,
              delay: idx * 0.08,
              ease: "power2.out",
              scrollTrigger: {
                trigger: root,
                start: "top 88%",
                once: true,
              },
              onUpdate: () => {
                node.textContent = `${formatCount(counter.val)}${suffix}`;
              },
              onComplete: () => {
                node.textContent = `${formatCount(target)}${suffix}`;
              },
            });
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
  }, [items]);

  return (
    <ul
      ref={gridRef}
      aria-label="Paws n' Play impact"
      className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-6 border-t border-border"
    >
      {items.map((stat) => (
        <li
          key={stat.id}
          data-reveal
          className="flex flex-col gap-1 rounded-2xl bg-card border border-border px-5 py-4"
        >
          <p
            data-stat-value={stat.value}
            data-stat-suffix={stat.suffix}
            className="text-3xl font-semibold tracking-tight text-foreground tabular-nums"
          >
            {formatCount(stat.value)}
            {stat.suffix}
          </p>
          <p className="text-sm text-foreground-secondary">{stat.label}</p>
        </li>
      ))}
    </ul>
  );
};

export default StatsGrid;
