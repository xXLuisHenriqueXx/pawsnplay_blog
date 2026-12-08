import { useRef } from "react";

import Header from "../ui/Header";
import Section from "../ui/Section";
import StatsGrid from "./StatsGrid";

import { ABOUT_CONTENT } from "@/static/data/AboutContent";
import { useReveal } from "@/hooks/useReveal";
import { useParallax } from "@/hooks/useParallax";
import { MOTION } from "@/lib/motion";

const About = () => {
  const { title, paragraphs, stats, image } = ABOUT_CONTENT;
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useReveal(sectionRef, {
    selector: "[data-reveal]",
    stagger: MOTION.stagger.standard,
  });

  useParallax(imageRef, {
    triggerRef: sectionRef,
    amount: MOTION.distance.parallaxImage,
  });

  return (
    <div ref={sectionRef}>
      <Section id="about" aria-label="About Us" className="max-w-7xl mx-auto">
        <Header title={title} animatedPaw />

        <div className="flex flex-row gap-x-8 items-center">
          <article className="flex flex-1 flex-col gap-y-3 text-foreground-secondary leading-relaxed">
            {paragraphs.map((paragraph) => (
              <p key={paragraph} data-reveal className="indent-8">
                {paragraph}
              </p>
            ))}
          </article>

          <div
            data-reveal
            className="hidden xl:block flex-1 max-w-xl overflow-hidden rounded-4xl"
          >
            <img
              ref={imageRef}
              className="w-full h-auto object-cover will-change-transform"
              src={image}
              alt="Cats resting together at Paws n' Play"
              width={1000}
              height={1168}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
        <StatsGrid items={stats} />
      </Section>
    </div>
  );
};

export default About;
