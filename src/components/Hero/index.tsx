import { useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";

import Section from "../ui/Section";
import UserActions from "./UserActions";

import { HERO_CONTENT } from "@/static/data/HeroContent";
import { loadGsap, scheduleScrollTriggerRefresh, scrollToSection } from "@/lib/gsap";
import { MOTION } from "@/lib/motion";

const Hero = () => {
  const { title, description, buttons } = HERO_CONTENT;
  const baseUrl = import.meta.env.BASE_URL;
  const sectionRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let cancelled = false;
    let revert: (() => void) | null = null;

    loadGsap().then(({ gsap }) => {
      if (cancelled || !sectionRef.current) return;

      const root = sectionRef.current;
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: MOTION.media.desktop,
          isMobile: MOTION.media.mobile,
          reduceMotion: MOTION.media.reducedMotion,
        },
        (context) => {
          const conditions = context.conditions ?? {
            isDesktop: false,
            reduceMotion: false,
          };

          if (
            !conditions.reduceMotion &&
            window.scrollY < 120 &&
            performance.now() < 900
          ) {
            const tl = gsap.timeline({
              defaults: { ease: MOTION.ease.out },
            });

            if (bgRef.current) {
              tl.fromTo(
                bgRef.current,
                { scale: 1.05 },
                {
                  scale: 1.0,
                  duration: MOTION.duration.editorial,
                  clearProps: "transform",
                },
                0,
              );
            }

            tl.from(
              "[data-hero-title]",
              {
                y: 14,
                duration: 0.5,
                clearProps: "transform",
              },
              0.04,
            )
              .from(
                "[data-hero-desc]",
                {
                  y: 12,
                  duration: 0.45,
                  clearProps: "transform",
                },
                "-=0.34",
              )
              .from(
                "[data-hero-action]",
                {
                  y: 12,
                  scale: 0.97,
                  stagger: 0.07,
                  duration: 0.42,
                  ease: MOTION.ease.bouncy,
                  clearProps: "transform",
                },
                "-=0.28",
              )
              .from(
                "[data-hero-cue]",
                {
                  y: 8,
                  opacity: 0,
                  duration: 0.4,
                  clearProps: "transform,opacity",
                },
                "-=0.18",
              );
          }

          if (conditions.isDesktop && !conditions.reduceMotion && bgRef.current) {
            gsap.to(bgRef.current, {
              yPercent: MOTION.distance.parallaxHero,
              ease: MOTION.ease.linear,
              scrollTrigger: {
                trigger: root,
                start: "top top",
                end: "bottom top",
                scrub: true,
              },
            });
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
  }, []);

  return (
    <div ref={sectionRef}>
      <Section
        id="hero"
        aria-label="Hero"
        className="relative items-center justify-center gap-y-8 min-h-dvh overflow-hidden"
      >
        <img
          ref={bgRef}
          src={`${baseUrl}hero/background_homepage.webp`}
          srcSet={`${baseUrl}hero/background_homepage-mobile.webp 768w, ${baseUrl}hero/background_homepage.webp 1456w`}
          sizes="100vw"
          alt=""
          aria-hidden="true"
          width={1456}
          height={816}
          fetchPriority="high"
          decoding="sync"
          className="absolute inset-0 h-[112%] w-full object-cover -z-2 will-change-transform"
        />
        <div
          className="absolute inset-0 bg-linear-to-b from-foreground/75 via-foreground/70 to-foreground -z-1"
          aria-hidden="true"
        ></div>

        <article className="flex flex-col gap-y-3 w-full max-w-2xl text-background text-center z-1">
          <h1
            data-hero-title
            className="text-4xl lg:text-5xl font-semibold tracking-tight"
          >
            {title}
          </h1>
          <p data-hero-desc className="text-background/80 leading-relaxed">
            {description}
          </p>
        </article>

        <UserActions items={buttons} />

        <button
          data-hero-cue
          type="button"
          onClick={() => scrollToSection("shop")}
          aria-label="Scroll to explore shop"
          className="group absolute bottom-6 left-1/2 -translate-x-1/2 z-1 flex flex-col items-center gap-1 rounded-full px-3 py-2 text-xs font-medium text-background/70 transition-colors duration-200 hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background/70 cursor-pointer"
        >
          <span>Explore</span>
          <ChevronDown
            className="size-4 transition-transform duration-200 group-hover:translate-y-0.5 motion-reduce:transition-none"
            aria-hidden="true"
          />
        </button>
      </Section>
    </div>
  );
};

export default Hero;
