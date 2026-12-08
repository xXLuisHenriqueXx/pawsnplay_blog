import { useRef } from "react";

import Button from "../ui/Button";
import Header from "../ui/Header";
import Section from "../ui/Section";
import ArticleList from "./ArticleList";

import { BLOG_CONTENT } from "@/static/data/BlogContent";
import { useReveal } from "@/hooks/useReveal";
import { useParallax } from "@/hooks/useParallax";
import { MOTION } from "@/lib/motion";

const Blog = () => {
  const { title, articles, image } = BLOG_CONTENT;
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
      <Section
        id="blog"
        aria-label="Blog"
        className="items-center bg-foreground/5"
      >
        <div className="flex flex-col gap-y-6 w-full max-w-7xl">
          <div className="flex flex-row gap-x-4 items-center justify-between">
            <Header title={title} />

            <Button
              data-reveal
              className="px-10 sm:px-14 border-foreground text-foreground hover:bg-foreground hover:text-background"
              variant="outline"
              aria-label="See all blog articles"
            >
              See All
            </Button>
          </div>

          <div className="flex flex-row gap-x-8 items-center">
            <div
              data-reveal
              className="hidden xl:block flex-1 max-w-xl overflow-hidden rounded-4xl"
            >
              <img
                ref={imageRef}
                className="w-full h-auto object-cover will-change-transform"
                src={image}
                alt="Pet care and activity insights"
                width={1000}
                height={1067}
                loading="lazy"
                decoding="async"
              />
            </div>

            <ArticleList items={articles} />
          </div>
        </div>
      </Section>
    </div>
  );
};

export default Blog;
