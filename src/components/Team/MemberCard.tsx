import { memo, useRef } from "react";
import type { TeamContentMember } from "@/static/data/TeamContent";
import { useCardTilt } from "@/hooks/useCardTilt";

interface Props {
  data: TeamContentMember;
}

const MemberCard = ({ data }: Props) => {
  const cardRef = useRef<HTMLLIElement>(null);
  useCardTilt(cardRef, 2.5);

  return (
    <li
      ref={cardRef}
      data-reveal
      data-cursor="paw"
      className="group/member relative flex shrink-0 flex-col w-full overflow-hidden rounded-3xl transition-transform duration-300 ease-out hover:-translate-y-1 motion-reduce:transition-none"
    >
      <div className="w-full aspect-square overflow-hidden rounded-3xl bg-foreground/5">
        <img
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover/member:scale-105 motion-reduce:transition-none"
          src={data.image}
          alt={data.name}
          width={560}
          height={560}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="flex flex-col gap-y-3 p-4 w-full">
        <div>
          <h3 className="font-semibold">{data.name}</h3>
          <p className="text-sm text-foreground-secondary">{data.role}</p>
        </div>

        <p className="text-xs leading-relaxed text-foreground-secondary">
          {data.description}
        </p>
      </div>
    </li>
  );
};

export default memo(MemberCard);
