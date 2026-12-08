import { useRef } from "react";

import Section from "../ui/Section";
import Header from "../ui/Header";
import MemberCard from "./MemberCard";

import { TEAM_CONTENT } from "@/static/data/TeamContent";
import { useReveal } from "@/hooks/useReveal";
import { MOTION } from "@/lib/motion";

const Team = () => {
  const { title, members } = TEAM_CONTENT;
  const sectionRef = useRef<HTMLDivElement>(null);

  useReveal(sectionRef, {
    selector: "[data-reveal]",
    stagger: MOTION.stagger.cards,
  });

  return (
    <div ref={sectionRef}>
      <Section id="team" aria-label="Our Team" className="max-w-7xl mx-auto">
        <Header title={title} />

        <ul className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full">
          {members.map((member) => (
            <MemberCard key={member.id} data={member} />
          ))}
        </ul>
      </Section>
    </div>
  );
};

export default Team;
