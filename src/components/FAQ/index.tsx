import { useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

import Section from "../ui/Section";
import Header from "../ui/Header";
import { FAQ_CONTENT } from "@/static/data/FaqContent";
import { useReveal } from "@/hooks/useReveal";
import { MOTION } from "@/lib/motion";
import { cn } from "@/lib/utils";

const FAQ = () => {
  const { title, subtitle, items } = FAQ_CONTENT;
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useReveal(sectionRef, {
    selector: "[data-reveal]",
    stagger: MOTION.stagger.standard,
  });

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div ref={sectionRef}>
      <Section id="faq" aria-label="Frequently Asked Questions" className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 flex flex-col gap-3">
            <Header title={title} />
            <p data-reveal className="text-sm leading-relaxed text-foreground-secondary">
              {subtitle}
            </p>
          </div>

          <ul className="lg:col-span-8 flex flex-col divide-y divide-border rounded-3xl border border-border bg-card px-6 py-2">
            {items.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const buttonId = `faq-trigger-${item.id}`;

              return (
                <li key={item.id} data-reveal className="py-1">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(item.id)}
                    className="group flex w-full items-center justify-between gap-4 py-4 text-left text-base font-medium text-foreground transition-colors duration-200 hover:text-foreground-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <span
                      className={cn(
                        "flex size-8 shrink-0 items-center justify-center rounded-full bg-foreground/6 text-foreground transition-[transform,background-color,color] duration-300 ease-[cubic-bezier(0.22,1.2,0.36,1)] motion-reduce:transition-none",
                        isOpen && "rotate-180 bg-foreground text-background",
                      )}
                      aria-hidden="true"
                    >
                      <ChevronDown className="size-4" />
                    </span>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={cn(
                      "grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none",
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                    )}
                  >
                    <div className="overflow-hidden">
                      <p
                        className={cn(
                          "pb-5 pr-8 text-sm leading-relaxed text-foreground-secondary transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none",
                          isOpen
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 -translate-y-1.5",
                        )}
                      >
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </Section>
    </div>
  );
};

export default FAQ;
