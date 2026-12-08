import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

import Logo from "../ui/Logo";
import Button from "../ui/Button";
import Modal from "./Modal";
import DesktopLinks from "./DesktopLinks";

import { NAVBAR_LINKS } from "../../static/data/NavbarLinks";
import { scrollToSection } from "@/lib/gsap";
import { cn } from "@/lib/utils";

const Navbar = () => {
  const [showModal, setShowModal] = useState<boolean>(false);
  const [isHidden, setIsHidden] = useState<boolean>(false);
  const [isPastHero, setIsPastHero] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const lastScrollY = useRef<number>(0);

  useEffect(() => {
    let rafId: number | null = null;

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        const currentY = window.scrollY;
        const heroThreshold = Math.max(window.innerHeight * 0.72, 320);

        setIsPastHero(currentY > heroThreshold);

        if (currentY <= 120) {
          setIsHidden(false);
        } else if (currentY > lastScrollY.current + 8) {
          setIsHidden(true);
        } else if (currentY < lastScrollY.current - 6) {
          setIsHidden(false);
        }

        lastScrollY.current = currentY;
      });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const ids = NAVBAR_LINKS.map((link) => link.id);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );

    const observeAll = () => {
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      });
    };

    observeAll();
    const mutationObserver = new MutationObserver(observeAll);
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  const surfaceClass = isPastHero
    ? "bg-foreground/95 backdrop-blur-xl shadow-md border border-background/15"
    : "bg-foreground/78 backdrop-blur-md border border-background/10";

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-99 p-2 pt-3 transition-transform duration-300 ease-out motion-reduce:transition-none focus-within:translate-y-0",
        isHidden && !showModal ? "-translate-y-full" : "translate-y-0",
      )}
    >
      <nav className="flex flex-row items-center justify-between">
        <Button
          className={cn(
            "group/logo transition-[background-color,border-color,box-shadow,transform] duration-300",
            surfaceClass,
          )}
          variant="ghost"
          aria-label="Paws n' Play - Back to top"
          onClick={() => scrollToSection("hero")}
        >
          <Logo />
        </Button>

        <DesktopLinks
          items={NAVBAR_LINKS}
          activeId={activeSection}
          surfaceClass={surfaceClass}
        />

        <Button
          className={cn(
            "md:hidden transition-[background-color,border-color,transform] duration-300",
            isPastHero && "shadow-md",
          )}
          variant="secondary"
          size="icon"
          onClick={() => setShowModal(!showModal)}
          aria-label={showModal ? "Close menu" : "Open menu"}
          aria-expanded={showModal}
          aria-controls="mobile-menu"
        >
          <div
            className={cn(
              "transition-transform duration-200 ease-in-out motion-reduce:transition-none",
              showModal ? "rotate-90" : "rotate-0",
            )}
          >
            {showModal ? <X /> : <Menu />}
          </div>
        </Button>

        <Modal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          items={NAVBAR_LINKS}
          activeId={activeSection}
        />

        <span className="hidden md:block w-12" aria-hidden="true"></span>
      </nav>
    </header>
  );
};

export default Navbar;
