import { useEffect, useRef, useState } from "react";
import { ArrowRight, Heart } from "lucide-react";

import Section from "../ui/Section";
import Header from "../ui/Header";
import Button from "../ui/Button";
import LottieIcon from "../ui/LottieIcon";
import ServiceCard from "./ServiceCard";

import { SERVICES_CONTENT } from "@/static/data/ServicesContent";
import { loadGsap, scheduleScrollTriggerRefresh, scrollToSection } from "@/lib/gsap";
import { getLenis } from "@/lib/lenis";
import { MOTION, prefersReducedMotion } from "@/lib/motion";
import { useReveal } from "@/hooks/useReveal";
import { useMagnetic } from "@/hooks/useMagnetic";
import { cn } from "@/lib/utils";

const Services = () => {
  const { title, items } = SERVICES_CONTENT;
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressYRef = useRef<HTMLDivElement>(null);
  const progressXRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  useMagnetic(ctaRef, 0.2, 8);

  useReveal(sectionRef, {
    selector: "[data-reveal]",
    stagger: MOTION.stagger.cards,
  });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let cancelled = false;
    let revert: (() => void) | null = null;

    loadGsap().then(({ gsap }) => {
      if (cancelled || !trackRef.current) return;

      const root = trackRef.current;
      const images = Array.from(
        root.querySelectorAll<HTMLElement>("[data-story-image]"),
      );
      if (!images.length) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          reduceMotion: MOTION.media.reducedMotion,
        },
        (context) => {
          if (context.conditions?.reduceMotion) return;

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
              start: "top top",
              end: "bottom bottom",
              scrub: 0.6,
              onUpdate: (self) => {
                const clamped = Math.max(0.05, self.progress);
                if (progressYRef.current) {
                  progressYRef.current.style.transform = `scaleY(${clamped})`;
                }
                if (progressXRef.current) {
                  progressXRef.current.style.transform = `scaleX(${clamped})`;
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
    const track = trackRef.current;
    if (!track || items.length <= 1) return;

    const trackTop = track.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(0, track.offsetHeight - window.innerHeight);
    const targetY = trackTop + (index / (items.length - 1)) * scrollable;

    const lenis = getLenis();
    if (lenis && !prefersReducedMotion()) {
      lenis.scrollTo(targetY, { duration: 0.8 });
    } else {
      window.scrollTo({
        top: targetY,
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
    }
  };

  const activeItem = items[activeIndex] ?? items[0];
  const isAdoption = activeItem.name.toLowerCase() === "adoption";

  return (
    <div ref={sectionRef} id="services" aria-label="Services">
      {/* Native sticky scroll-storytelling runway (desktop + mobile; hidden under prefers-reduced-motion) */}
      <div
        ref={trackRef}
        className="relative h-[340vh] lg:h-[380vh] motion-reduce:hidden"
      >
        <div className="sticky top-0 flex min-h-dvh w-full items-center py-16 lg:py-20">
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-6 lg:gap-8">
            <div className="flex items-center justify-between gap-4">
              <Header title={title} animatedPaw />
              <div className="flex items-center gap-3 text-xs font-medium text-foreground-secondary">
                <span className="hidden sm:inline">Scroll to explore</span>
                <span className="tabular-nums font-semibold text-foreground">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(items.length).padStart(2, "0")}
                </span>
              </div>
            </div>

            {/* Mobile horizontal progress bar */}
            <div
              className="h-1 w-full overflow-hidden rounded-full bg-border lg:hidden"
              aria-hidden="true"
            >
              <div
                ref={progressXRef}
                className="h-full w-full origin-left scale-x-[0.2] bg-foreground will-change-transform"
              />
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-center lg:gap-10">
              {/* Visual showcase — first on mobile, right column on desktop */}
              <div className="order-1 lg:order-2 lg:col-span-7 relative h-60 sm:h-80 lg:h-[500px] w-full overflow-hidden rounded-3xl lg:rounded-4xl bg-foreground/10">
                {items.map((item, idx) => (
                  <div
                    key={item.id}
                    data-story-image
                    className={cn(
                      "absolute inset-0 h-full w-full will-change-transform",
                      idx === activeIndex ? "opacity-100" : "opacity-0",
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
                      className="absolute inset-0 bg-linear-to-t from-foreground/75 via-foreground/15 to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-background lg:bottom-6 lg:left-6 lg:right-6">
                      <h3 className="text-2xl font-semibold tracking-tight lg:text-3xl">
                        {item.name}
                      </h3>
                    </div>
                  </div>
                ))}
              </div>

              {/* Controls & narrative — second on mobile, left column on desktop */}
              <div className="order-2 lg:order-1 lg:col-span-5 flex flex-col gap-4 lg:gap-6">
                {/* Mobile chapter pills + active description */}
                <div className="flex flex-col gap-3 lg:hidden">
                  <ul
                    className="flex items-center gap-1.5 overflow-x-auto pb-1"
                    aria-label="Service chapters"
                  >
                    {items.map((item, idx) => {
                      const isActive = idx === activeIndex;
                      return (
                        <li key={item.id} className="shrink-0">
                          <button
                            type="button"
                            aria-pressed={isActive}
                            onClick={() => handleSelectStep(idx)}
                            className={cn(
                              "shrink-0 rounded-full px-3.5 py-2 text-xs font-medium transition-[background-color,color] duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                              isActive
                                ? "bg-foreground text-background"
                                : "bg-card border border-border text-foreground-secondary",
                            )}
                          >
                            {item.name}
                          </button>
                        </li>
                      );
                    })}
                  </ul>

                  <p className="min-h-18 text-sm leading-relaxed text-foreground-secondary">
                    {activeItem.description}
                  </p>
                </div>

                {/* Desktop vertical chapter rail */}
                <div className="relative hidden pl-5 lg:block">
                  <div
                    className="absolute top-1 bottom-1 left-0 w-0.5 rounded-full bg-border overflow-hidden"
                    aria-hidden="true"
                  >
                    <div
                      ref={progressYRef}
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
                              "w-full text-left rounded-2xl px-4 py-3 transition-[background-color,transform] duration-300 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                              isActive
                                ? "bg-foreground text-background shadow-sm translate-x-1"
                                : "text-foreground-secondary hover:bg-foreground/5 hover:text-foreground",
                            )}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-lg font-semibold">
                                {item.name}
                              </span>
                              <span
                                className={cn(
                                  "text-xs tabular-nums",
                                  isActive
                                    ? "text-background/80"
                                    : "text-foreground/75",
                                )}
                              >
                                0{idx + 1}
                              </span>
                            </div>
                            <div
                              className={cn(
                                "grid transition-[grid-template-rows] duration-300 ease-out",
                                isActive ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                              )}
                            >
                              <div className="overflow-hidden">
                                <p className="pt-1.5 text-sm leading-relaxed text-background/80">
                                  {item.description}
                                </p>
                              </div>
                            </div>
                          </button>
                        </li>
                      );
                    })}
                  </ol>
                </div>

                <div
                  ref={ctaRef}
                  className="flex items-center gap-3 pt-1 w-fit will-change-transform"
                >
                  <Button
                    variant="secondary"
                    className="group/svc px-6"
                    onClick={() => scrollToSection("contact")}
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
            </div>
          </div>
        </div>
      </div>

      {/* Reduced-Motion static Bento Grid fallback */}
      <Section
        aria-label="Services overview"
        className="hidden motion-reduce:flex max-w-7xl mx-auto"
      >
        <Header title={title} />
        <ul className="grid grid-cols-2 lg:grid-cols-3 gap-3">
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
