import { PawPrint } from "lucide-react";

import LottieIcon from "./LottieIcon";
import { cn } from "@/lib/utils";

interface Props {
  title: string;
  className?: string;
  animatedPaw?: boolean;
}

const Header = ({ title, className, animatedPaw = false }: Props) => {
  const staticPaw = (
    <PawPrint
      className="size-7 fill-foreground transition-transform duration-300 ease-out group-hover/header:-rotate-12 group-hover/header:scale-110 motion-reduce:transition-none"
      aria-hidden="true"
    />
  );

  return (
    <div
      data-reveal
      className={cn(
        "group/header flex flex-row items-center gap-x-2.5 h-12 text-foreground",
        className,
      )}
    >
      {animatedPaw ? (
        <LottieIcon
          name="paw-step"
          className="size-8"
          fallback={staticPaw}
        />
      ) : (
        staticPaw
      )}
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
    </div>
  );
};

export default Header;
