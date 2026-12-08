import { useEffect, useRef } from "react";
import ProductCard from "./ProductCard";
import Empty from "./Empty";

import type { ShopContentProduct } from "@/static/data/ShopContent";
import { loadGsap } from "@/lib/gsap";
import { MOTION, prefersReducedMotion } from "@/lib/motion";

interface Props {
  items: ShopContentProduct[];
  filterKey?: string;
}

const ProductList = ({ items, filterKey }: Props) => {
  const listRef = useRef<HTMLUListElement>(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const list = listRef.current;
    if (!list || !items.length) return;

    let cancelled = false;
    let revert: (() => void) | null = null;

    loadGsap().then(({ gsap }) => {
      if (cancelled || !listRef.current) return;
      const cards = Array.from(
        listRef.current.querySelectorAll<HTMLElement>(":scope > li"),
      ).slice(0, 6);
      if (!cards.length) return;

      const ctx = gsap.context(() => {
        if (prefersReducedMotion()) {
          gsap.from(cards, {
            opacity: 0,
            duration: 0.25,
            clearProps: "opacity",
          });
        } else {
          gsap.from(cards, {
            opacity: 0,
            y: 12,
            scale: 0.98,
            duration: 0.35,
            stagger: 0.045,
            ease: MOTION.ease.out,
            clearProps: "transform,opacity",
          });
        }
      }, listRef.current);

      revert = () => ctx.revert();
    });

    return () => {
      cancelled = true;
      revert?.();
    };
  }, [filterKey, items.length]);

  return (
    <div data-reveal>
      {items.length ? (
        <ul
          ref={listRef}
          className="flex flex-row items-center justify-start gap-x-4 w-full overflow-x-auto py-2"
        >
          {items.map((product) => (
            <ProductCard key={product.id} data={product} />
          ))}
        </ul>
      ) : (
        <Empty />
      )}
    </div>
  );
};

export default ProductList;
