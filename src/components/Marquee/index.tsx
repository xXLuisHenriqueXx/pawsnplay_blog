import { PawPrint } from "lucide-react";

const MARQUEE_ITEMS = [
  "Professional Grooming",
  "Preventive Veterinary Care",
  "Safe Pet Boarding",
  "Positive Training",
  "Loving Pet Adoption",
  "Daily Pet Essentials",
];

// Two repeats per half guarantee each half exceeds ultrawide viewports (2560px+)
const HALF_ITEMS = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

const MarqueeHalf = ({ hidden = false }: { hidden?: boolean }) => (
  <ul
    aria-hidden={hidden || undefined}
    className="flex shrink-0 items-center"
  >
    {HALF_ITEMS.map((item, idx) => (
      <li
        key={`${item}-${idx}`}
        className="flex shrink-0 items-center gap-8 pr-8 text-sm font-medium tracking-tight text-background/85 whitespace-nowrap"
      >
        <span>{item}</span>
        <PawPrint
          className="size-3.5 fill-background/40 text-background/40 shrink-0"
          aria-hidden="true"
        />
      </li>
    ))}
  </ul>
);

const Marquee = () => {
  return (
    <div
      aria-label="Our pet care pillars"
      className="group relative w-full overflow-hidden border-y border-background/10 bg-foreground py-4 select-none"
    >
      {/* Animated seamless track (hidden under prefers-reduced-motion) */}
      <div className="flex w-max animate-marquee will-change-transform group-hover:[animation-play-state:paused] motion-reduce:hidden">
        <MarqueeHalf />
        <MarqueeHalf hidden />
      </div>

      {/* Static fallback for prefers-reduced-motion */}
      <ul className="hidden motion-reduce:flex flex-wrap items-center justify-center gap-x-6 gap-y-2 px-6">
        {MARQUEE_ITEMS.map((item) => (
          <li
            key={item}
            className="flex items-center gap-2 text-sm font-medium tracking-tight text-background/85"
          >
            <PawPrint
              className="size-3.5 fill-background/40 text-background/40 shrink-0"
              aria-hidden="true"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Marquee;
