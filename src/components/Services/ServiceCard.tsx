import { useEffect, useRef, useState } from "react";
import { BadgeInfo } from "lucide-react";

import Button from "../ui/Button";

import type { ServicesContentItem } from "@/static/data/ServicesContent";
import { useCardTilt } from "@/hooks/useCardTilt";
import { cn } from "@/lib/utils";

interface Props {
  data: ServicesContentItem;
  className?: string;
}

const ServiceCard = ({ data, className }: Props) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const cardRef = useRef<HTMLLIElement>(null);
  useCardTilt(cardRef, 2.5);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDownOutside = (event: PointerEvent) => {
      if (cardRef.current && !cardRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDownOutside);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDownOutside);
    };
  }, [isOpen]);

  return (
    <li
      ref={cardRef}
      data-reveal
      data-cursor="paw"
      onClick={() => setIsOpen((prev) => !prev)}
      onMouseLeave={() => setIsOpen(false)}
      className={cn(
        "group/card relative flex flex-col items-center justify-center w-full h-full min-h-80 aspect-square shrink-0 cursor-pointer overflow-hidden rounded-4xl p-4 text-background text-center transition-[transform,box-shadow] duration-300 ease-out hover:shadow-xl motion-reduce:transition-none",
        className,
      )}
    >
      <img
        className="absolute inset-0 h-full w-full object-cover -z-1 transition-transform duration-500 ease-out group-hover/card:scale-105 motion-reduce:transition-none"
        src={data.image}
        alt={data.name}
        width={800}
        height={800}
        loading="lazy"
        decoding="async"
      />

      <h3 className="text-3xl font-semibold tracking-tight">{data.name}</h3>

      <div
        className={cn(
          "pointer-events-none absolute inset-0 flex h-full w-full flex-col items-center justify-center gap-y-4 bg-foreground/50 p-4 opacity-0 backdrop-blur-xl transition-opacity duration-300 group-hover/card:pointer-events-auto group-hover/card:opacity-100",
          isOpen && "pointer-events-auto opacity-100",
        )}
      >
        <div>
          <p className="text-3xl font-semibold tracking-tight">{data.name}</p>
          <p className="max-w-xl">{data.description}</p>
        </div>

        <Button
          className="w-full max-w-sm"
          onClick={(e) => e.stopPropagation()}
          aria-label={`Learn more about ${data.name}`}
        >
          <BadgeInfo /> Learn More
        </Button>
      </div>
    </li>
  );
};

export default ServiceCard;
