import { useRef } from "react";

import Card from "../ui/Card";
import Button from "../ui/Button";

import useDismiss from "../../hooks/useDismiss";
import type { NavbarLink } from "../../static/data/NavbarLinks";
import { cn } from "@/lib/utils";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  items: NavbarLink[];
  activeId?: string;
}

const Modal = ({ isOpen, onClose, items, activeId }: Props) => {
  const ref = useRef<HTMLDivElement>(null);
  useDismiss({ ref, enabled: isOpen, onDismiss: onClose });

  return (
    <nav
      id="mobile-menu"
      ref={ref}
      className={cn(
        "absolute top-18 right-4 z-99 transition-[opacity,transform] duration-250 ease-out motion-reduce:transition-none",
        {
          "opacity-100 translate-y-0": isOpen,
          "opacity-0 -translate-y-2 pointer-events-none": !isOpen,
        },
      )}
      aria-label="Mobile navigation"
    >
      <Card className="rounded-3xl p-3 shadow-lg">
        <ul className="flex flex-col gap-1">
          {items.map(({ id, text, action }) => {
            const isActive = activeId === id;
            return (
              <li key={id}>
                <Button
                  className={cn(
                    "w-full px-12 text-foreground hover:bg-foreground/10 hover:text-foreground",
                    isActive && "bg-foreground text-background hover:bg-foreground hover:text-background",
                  )}
                  variant="ghost"
                  aria-current={isActive ? "location" : undefined}
                  aria-label={`Navigate to ${text}`}
                  onClick={() => {
                    action();
                    onClose();
                  }}
                >
                  {text}
                </Button>
              </li>
            );
          })}
        </ul>
      </Card>
    </nav>
  );
};

export default Modal;
