import { scrollToSection } from "@/lib/gsap";

export interface NavbarLink {
  id: string;
  text: string;
  action: () => void;
}

export const NAVBAR_LINKS: NavbarLink[] = [
  {
    id: "shop",
    text: "Shop",
    action: () => scrollToSection("shop"),
  },
  {
    id: "services",
    text: "Services",
    action: () => scrollToSection("services"),
  },
  {
    id: "about",
    text: "About Us",
    action: () => scrollToSection("about"),
  },
  {
    id: "blog",
    text: "Blog",
    action: () => scrollToSection("blog"),
  },
  {
    id: "team",
    text: "Our Team",
    action: () => scrollToSection("team"),
  },
];
