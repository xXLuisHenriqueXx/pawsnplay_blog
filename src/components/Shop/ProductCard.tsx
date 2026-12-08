import { useEffect, useRef, useState } from "react";
import { Check, Heart, Minus, Plus, ShoppingCart } from "lucide-react";

import Button from "../ui/Button";
import LottieIcon from "../ui/LottieIcon";

import { cn } from "@/lib/utils";
import { formatNumber } from "@/utils/formatNumber";
import { formatPrice } from "@/utils/formatPrice";
import type { ShopContentProduct } from "@/static/data/ShopContent";

interface Props {
  data: ShopContentProduct;
}

const ProductCard = ({ data }: Props) => {
  const [count, setCount] = useState<number>(1);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [wishlisted, setWishlisted] = useState<boolean>(false);
  const [heartTick, setHeartTick] = useState<number>(0);
  const [added, setAdded] = useState<boolean>(false);
  const cardRef = useRef<HTMLLIElement>(null);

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

  useEffect(() => {
    if (!added) return;
    const timer = window.setTimeout(() => setAdded(false), 1600);
    return () => window.clearTimeout(timer);
  }, [added]);

  return (
    <li
      ref={cardRef}
      data-cursor="paw"
      onClick={() => setIsOpen((prev) => !prev)}
      onMouseLeave={() => setIsOpen(false)}
      className="group/card relative h-120 w-full max-w-sm shrink-0 cursor-pointer overflow-hidden rounded-4xl p-4 text-background transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1.5 hover:shadow-xl motion-reduce:transition-none motion-reduce:transform-none"
    >
      <img
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover/card:scale-105 motion-reduce:transition-none"
        src={data.image}
        alt={data.name}
        width={384}
        height={480}
        loading="lazy"
        decoding="async"
      />

      <div
        className={cn(
          "pointer-events-none absolute inset-0 flex h-full w-full flex-col items-center justify-between bg-foreground/60 p-5 opacity-0 backdrop-blur-lg transition-opacity duration-300 group-hover/card:pointer-events-auto group-hover/card:opacity-100 motion-reduce:transition-none",
          isOpen && "pointer-events-auto opacity-100",
        )}
      >
        <div className="flex flex-row items-center justify-between w-full">
          <p className="text-2xl font-medium tabular-nums">
            ₦ {formatPrice(data.price)}
          </p>

          <Button
            size="icon"
            onClick={(e) => {
              e.stopPropagation();
              setWishlisted((prev) => {
                const next = !prev;
                if (next) setHeartTick((t) => t + 1);
                return next;
              });
            }}
            aria-pressed={wishlisted}
            aria-label={
              wishlisted
                ? `Remove ${data.name} from wishlist`
                : `Add ${data.name} to wishlist`
            }
          >
            {wishlisted ? (
              <LottieIcon
                name="adopt-heart"
                className="size-6"
                loadOnDemand
                active={wishlisted}
                playKey={heartTick}
                fallback={<Heart className="size-4 fill-error text-error" />}
              />
            ) : (
              <Heart className="size-4 transition-transform duration-200" />
            )}
          </Button>
        </div>

        <div className="flex flex-col items-center gap-1 text-center">
          <h3 className="text-2xl font-semibold tracking-tight">{data.name}</h3>
          <p className="text-sm text-background/85">{data.description}</p>
        </div>

        <div
          className="flex flex-row items-center gap-x-2"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex flex-row items-center">
            <Button
              className="rounded-r-none"
              onClick={() => setCount(Math.max(1, count - 1))}
              disabled={count <= 1}
              aria-label={`Decrease quantity of ${data.name}`}
            >
              <Minus />
            </Button>

            <div
              className="flex items-center h-12 px-4 bg-background text-primary tabular-nums font-medium"
              aria-label={`Current quantity: ${count}`}
            >
              {formatNumber(count)}
            </div>

            <Button
              className="rounded-l-none"
              onClick={() => setCount(count + 1)}
              aria-label={`Increase quantity of ${data.name}`}
            >
              <Plus />
            </Button>
          </div>

          <Button
            className="min-w-36"
            onClick={() => setAdded(true)}
            aria-label={`Add ${data.name} to cart`}
          >
            {added ? <Check /> : <ShoppingCart />}
            <span>{added ? "Added" : "Add to cart"}</span>
          </Button>
        </div>
      </div>
    </li>
  );
};

export default ProductCard;
