import { PawPrint } from "lucide-react";

const MARQUEE_ITEMS = [
  "Professional Grooming",
  "Preventive Veterinary Care",
  "Safe Pet Boarding",
  "Positive Training",
  "Loving Pet Adoption",
  "Daily Pet Essentials",
];

const MarqueeTrack = ({ hidden = false }: { hidden?: boolean }) => (
  <ul
    aria-hidden={hidden || undefined}
    className="flex shrink-0 items-center gap-8 pr-8"
  >
    {MARQUEE_ITEMS.map((item) => (
      <li
        key={item}
        className="flex shrink-0 items-center gap-8 text-sm font-medium tracking-tight text-background/85"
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
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-2 motion-reduce:px-6">
        <MarqueeTrack />
        <div className="motion-reduce:hidden">
          <MarqueeTrack hidden />
        </div>
      </div>
    </div>
  );
};

export default Marquee;
