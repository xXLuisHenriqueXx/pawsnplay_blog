import { useEffect, useRef, useState } from "react";
import { ArrowRight, Heart } from "lucide-react";

import Section from "../ui/Section";
import Header from "../ui/Header";
import Button from "../ui/Button";
import LottieIcon from "../ui/LottieIcon";
import ServiceCard from "./ServiceCard";

import { SERVICES_CONTENT } from "@/static/data/ServicesContent";
import { loadGsap, scheduleScrollTriggerRefresh, scrollToSection } from "@/lib/gsap";
import { MOTION } from "@/lib/motion";
import { useReveal } from "@/hooks/useReveal";
import { useMagnetic } from "@/hooks/useMagnetic";
import { cn } from "@/lib/utils";

const Services = () => {
  const { title, items } = SERVICES_CONTENT;
  const sectionRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<{ start: number; end: number } | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  useMagnetic(ctaRef, 0.2, 8);

  useReveal(sectionRef, {
    selector: "[data-reveal]",
    stagger: MOTION.stagger.cards,
  });

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let cancelled = false;
    let revert: (() => void) | null = null;

    loadGsap().then(({ gsap, ScrollTrigger }) => {
      if (cancelled || !stageRef.current) return;

      const root = stageRef.current;
      const images = Array.from(
        root.querySelectorAll<HTMLElement>("[data-story-image]"),
      );
      if (!images.length) return;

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

          images.forEach((img, idx) => {
            gsap.set(img, {
              opacity: idx === 0 ? 1 : 0,
              scale: idx === 0 ? 1 : 1.06,
            });
          });

          const totalSteps = items.length - 1;
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: root,
              start: "top 14%",
              end: `+=${totalSteps * 520}`,
              pin: true,
              scrub: 0.75,
              anticipatePin: 1,
              onUpdate: (self) => {
                scrollTriggerRef.current = {
                  start: self.start,
                  end: self.end,
                };
                if (progressRef.current) {
                  progressRef.current.style.transform = `scaleY(${Math.max(0.05, self.progress)})`;
                }
                const idx = Math.min(
                  items.length - 1,
                  Math.max(0, Math.round(self.progress * totalSteps)),
                );
                setActiveIndex((prev) => (prev === idx ? prev : idx));
              },
            },
          });

          for (let i = 0; i < totalSteps; i++) {
            tl.to(
              images[i],
              { opacity: 0, scale: 0.97, duration: 1, ease: "power1.inOut" },
              i,
            ).to(
              images[i + 1],
              { opacity: 1, scale: 1, duration: 1, ease: "power1.inOut" },
              i,
            );
          }

          const st = tl.scrollTrigger;
          if (st) {
            scrollTriggerRef.current = { start: st.start, end: st.end };
          }

          return () => {
            scrollTriggerRef.current = null;
            ScrollTrigger.refresh();
          };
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
  }, [items.length]);

  const handleSelectStep = (index: number) => {
    setActiveIndex(index);
    const bounds = scrollTriggerRef.current;
    if (bounds && items.length > 1) {
      const targetY =
        bounds.start + (index / (items.length - 1)) * (bounds.end - bounds.start);
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  const activeItem = items[activeIndex] ?? items[0];
  const isAdoption = activeItem.name.toLowerCase() === "adoption";

  return (
    <div ref={sectionRef}>
      <Section id="services" aria-label="Services" className="max-w-7xl mx-auto">
        <Header title={title} animatedPaw />

        {/* Desktop Pinned Storytelling Stage (hidden on mobile and under prefers-reduced-motion) */}
        <div
          ref={stageRef}
          className="hidden lg:grid motion-reduce:hidden grid-cols-12 gap-8 items-center min-h-[540px] py-4"
        >
          <div className="col-span-5 flex flex-col gap-6">
            <div className="flex items-center justify-between text-xs font-medium text-foreground-secondary">
              <span className="tabular-nums">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(items.length).padStart(2, "0")}
              </span>
              <span>Scroll to explore services</span>
            </div>

            <div className="relative pl-5">
              <div
                className="absolute top-1 bottom-1 left-0 w-[2px] rounded-full bg-border overflow-hidden"
                aria-hidden="true"
              >
                <div
                  ref={progressRef}
                  className="h-full w-full origin-top scale-y-[0.2] bg-foreground will-change-transform"
                />
              </div>

              <ol className="flex flex-col gap-2">
                {items.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => handleSelectStep(idx)}
                        aria-current={isActive ? "step" : undefined}
                        className={cn(
                          "w-full text-left rounded-2xl px-4 py-3 transition-[background-color,transform,opacity] duration-300 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                          isActive
                            ? "bg-foreground text-background shadow-sm translate-x-1"
                            : "text-foreground/70 hover:bg-foreground/5 hover:text-foreground",
                        )}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-lg font-semibold">
                            {item.name}
                          </span>
                          <span className="text-xs tabular-nums opacity-60">
                            0{idx + 1}
                          </span>
                        </div>
                        {isActive && (
                          <p className="mt-1.5 text-sm leading-relaxed text-background/80">
                            {item.description}
                          </p>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div ref={ctaRef} className="flex items-center gap-3 pt-1 w-fit will-change-transform">
              <Button
                variant="secondary"
                className="group/svc px-6"
                onClick={() => scrollToSection("contact")}
                aria-label={
                  isAdoption
                    ? "Start a pet adoption inquiry"
                    : `Book or learn more about ${activeItem.name}`
                }
              >
                {isAdoption && (
                  <LottieIcon
                    name="adopt-heart"
                    className="size-6 -ml-1"
                    loadOnDemand
                    active={isAdoption}
                    playKey={isAdoption ? 1 : 0}
                    fallback={<Heart className="size-4 fill-current" />}
                  />
                )}
                <span>
                  {isAdoption
                    ? "Adopt a companion"
                    : `Inquire about ${activeItem.name}`}
                </span>
                <ArrowRight
                  className="size-4 transition-transform duration-200 ease-out group-hover/svc:translate-x-1"
                  aria-hidden="true"
                />
              </Button>
            </div>
          </div>

          <div className="col-span-7 relative h-[520px] w-full overflow-hidden rounded-4xl bg-foreground/10">
            {items.map((item, idx) => (
              <div
                key={item.id}
                data-story-image
                className={cn(
                  "absolute inset-0 h-full w-full will-change-transform",
                  idx === 0 ? "opacity-100" : "opacity-0",
                )}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  width={800}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <div
                  className="absolute inset-0 bg-linear-to-t from-foreground/70 via-foreground/15 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-background">
                  <div>
                    <p className="text-xs font-medium text-background/75 tabular-nums">
                      Service 0{idx + 1}
                    </p>
                    <h3 className="text-3xl font-bold">{item.name}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile / Tablet & Reduced-Motion Bento Grid */}
        <ul className="grid lg:hidden motion-reduce:grid grid-cols-2 lg:grid-cols-3 gap-3">
          {items.map((item, index) => {
            const isLast = index === items.length - 1;

            return (
              <ServiceCard
                key={item.id}
                className={
                  isLast
                    ? "col-span-2 aspect-2/1 lg:col-span-1 lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:aspect-1/2"
                    : ""
                }
                data={item}
              />
            );
          })}
        </ul>
      </Section>
    </div>
  );
};

export default Services;
