import Button from "../ui/Button";

import type { HeroContentButton } from "@/static/data/HeroContent";

interface Props {
  items: HeroContentButton[];
}

const UserActions = ({ items }: Props) => {
  return (
    <div className="flex flex-row items-center gap-x-3 w-full max-w-2xl z-1">
      {items.map(({ id, label, icon: Icon, variant, action }) => (
        <Button
          key={id}
          data-hero-action
          className="group/cta flex-1"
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
      ))}
    </div>
  );
};

export default UserActions;
