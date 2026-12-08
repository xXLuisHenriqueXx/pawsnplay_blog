import { useRef } from "react";
import Button from "../ui/Button";

import type { HeroContentButton } from "@/static/data/HeroContent";
import { useMagnetic } from "@/hooks/useMagnetic";

interface Props {
  items: HeroContentButton[];
}

const MagneticAction = ({ item }: { item: HeroContentButton }) => {
  const { label, icon: Icon, variant, action } = item;
  const wrapRef = useRef<HTMLDivElement>(null);
  useMagnetic(wrapRef, 0.22, 8);

  return (
    <div ref={wrapRef} data-hero-action className="flex-1 will-change-transform">
      <Button
        className="group/cta w-full"
        variant={variant}
        onClick={action}
        aria-label={label}
      >
        <Icon
          className="transition-transform duration-200 ease-out group-hover/cta:-rotate-12 group-hover/cta:scale-110 motion-reduce:transition-none"
          aria-hidden="true"
        />
        <span>{label}</span>
      </Button>
    </div>
  );
};

const UserActions = ({ items }: Props) => {
  return (
    <div className="flex flex-row items-center gap-x-3 w-full max-w-2xl z-1">
      {items.map((item) => (
        <MagneticAction key={item.id} item={item} />
      ))}
    </div>
  );
};

export default UserActions;
