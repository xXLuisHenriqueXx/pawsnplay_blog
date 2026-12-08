import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "relative flex shrink-0 flex-row items-center justify-center gap-3 text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 transition-[transform,background-color,color,border-color,box-shadow,opacity] duration-200 ease-[cubic-bezier(0.22,1.2,0.36,1)] hover:-translate-y-[1px] active:translate-y-0 active:scale-[0.97] motion-reduce:transition-none motion-reduce:transform-none rounded-full cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:active:scale-100 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-background text-foreground hover:bg-foreground hover:text-background",
        secondary:
          "bg-foreground text-background hover:bg-background hover:text-foreground",
        outline:
          "border border-background text-background bg-transparent hover:bg-background hover:text-foreground-secondary",
        ghost:
          "text-background hover:text-foreground-secondary hover:bg-foreground/10",
      },
      size: {
        default: "h-12 px-4",
        icon: "size-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export type ButtonVariants = "default" | "secondary" | "outline" | "ghost";
export type ButtonSizes = "default" | "icon";

type Props = ButtonPrimitive.Props & {
  variant?: ButtonVariants;
  size?: ButtonSizes;
};

const Button = ({
  className,
  variant = "default",
  size = "default",
  ...props
}: Props) => {
  return (
    <ButtonPrimitive
      className={cn(buttonVariants({ variant, size, className }))}
      data-slot="button"
      {...props}
    />
  );
};

export default Button;
