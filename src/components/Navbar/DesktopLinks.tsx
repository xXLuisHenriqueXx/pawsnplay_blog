import Button from "../ui/Button";

import type { NavbarLink } from "../../static/data/NavbarLinks";
import { cn } from "@/lib/utils";

interface Props {
  items: NavbarLink[];
  activeId?: string;
  surfaceClass?: string;
}

const DesktopLinks = ({ items, activeId, surfaceClass }: Props) => {
  return (
    <ul
      className={cn(
        "hidden md:flex flex-row items-center gap-0.5 p-1.5 rounded-full transition-[background-color,border-color,box-shadow] duration-300",
        surfaceClass ?? "bg-foreground/75 backdrop-blur-lg",
      )}
    >
      {items.map(({ id, text, action }) => {
        const isActive = activeId === id;
        return (
          <li key={id}>
            <Button
              className={cn(
                "h-10 px-4 hover:text-background hover:bg-background/12",
                isActive && "bg-background text-foreground hover:bg-background hover:text-foreground",
              )}
              variant="ghost"
              onClick={action}
              aria-current={isActive ? "location" : undefined}
              aria-label={`Navigate to ${text}`}
            >
              {text}
            </Button>
          </li>
        );
      })}
    </ul>
  );
};

export default DesktopLinks;
