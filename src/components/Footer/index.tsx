import { useRef, useState, type FormEvent } from "react";
import { ArrowUp, Check, Mail, MapPin, Phone } from "lucide-react";

import Logo from "../ui/Logo";
import Button from "../ui/Button";
import { scrollToSection } from "@/lib/gsap";
import { useReveal } from "@/hooks/useReveal";
import { MOTION } from "@/lib/motion";

const EXPLORE_LINKS = [
  { id: "shop", label: "Shop" },
  { id: "services", label: "Services" },
  { id: "about", label: "About Us" },
  { id: "blog", label: "Blog" },
  { id: "team", label: "Our Team" },
  { id: "faq", label: "Common Questions" },
  { id: "contact", label: "Get in touch" },
];

const SERVICE_LINKS = [
  "Grooming",
  "Boarding",
  "Training",
  "Veterinary",
  "Adoption",
];

const Footer = () => {
  const footerRef = useRef<HTMLElement>(null);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useReveal(footerRef, {
    selector: "[data-reveal]",
    stagger: MOTION.stagger.standard,
  });

  const handleSubscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer
      ref={footerRef}
      aria-label="Footer"
      className="w-full border-t border-background/12 bg-foreground text-background"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-6 py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & newsletter */}
          <div data-reveal className="flex flex-col gap-4 lg:col-span-5">
            <button
              type="button"
              onClick={() => scrollToSection("hero")}
              aria-label="Paws n' Play - Back to top"
              className="group/logo w-fit rounded-full py-1 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background/70 cursor-pointer"
            >
              <Logo />
            </button>

            <p className="max-w-sm text-sm leading-relaxed text-background/75">
              Complete pet care, veterinary services, grooming, boarding,
              adoption, and daily essentials under one roof.
            </p>

            <div className="pt-2 max-w-sm">
              <p className="mb-2 text-sm font-medium text-background">
                Pet care notes
              </p>
              {subscribed ? (
                <p
                  role="status"
                  aria-live="polite"
                  className="flex items-center gap-2 rounded-2xl border border-background/15 bg-background/8 px-4 py-3 text-sm text-background"
                >
                  <Check className="size-4 shrink-0" aria-hidden="true" />
                  <span>You are subscribed to seasonal care guides.</span>
                </p>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="flex flex-row items-center gap-2"
                >
                  <label htmlFor="footer-newsletter" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="footer-newsletter"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                    className="h-11 min-w-0 flex-1 rounded-full border border-background/20 bg-background/8 px-4 text-sm text-background placeholder:text-background/60 outline-none transition-colors duration-200 focus:border-background/60"
                  />
                  <Button
                    type="submit"
                    variant="default"
                    className="h-11 px-5 hover:bg-background/90 hover:text-foreground"
                  >
                    Subscribe
                  </Button>
                </form>
              )}
            </div>
          </div>

          {/* Explore */}
          <nav
            data-reveal
            aria-label="Footer navigation"
            className="flex flex-col gap-3 lg:col-span-2"
          >
            <h2 className="text-sm font-semibold text-background">Explore</h2>
            <ul className="flex flex-col gap-2">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(link.id)}
                    className="text-sm text-background/75 transition-[color,transform] duration-200 hover:translate-x-0.5 hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background/70 rounded cursor-pointer motion-reduce:transition-none"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <div data-reveal className="flex flex-col gap-3 lg:col-span-2">
            <h2 className="text-sm font-semibold text-background">Services</h2>
            <ul className="flex flex-col gap-2">
              {SERVICE_LINKS.map((service) => (
                <li key={service}>
                  <button
                    type="button"
                    onClick={() => scrollToSection("services")}
                    className="text-sm text-background/75 transition-[color,transform] duration-200 hover:translate-x-0.5 hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background/70 rounded cursor-pointer motion-reduce:transition-none"
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit & Hours */}
          <div data-reveal className="flex flex-col gap-3 lg:col-span-3">
            <h2 className="text-sm font-semibold text-background">Visit us</h2>
            <ul className="flex flex-col gap-3 text-sm text-background/75">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 size-4 shrink-0 text-background/75"
                  aria-hidden="true"
                />
                <span>123, Yaya Abatan st, Ogba Lagos.</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail
                  className="size-4 shrink-0 text-background/75"
                  aria-hidden="true"
                />
                <a
                  href="mailto:hello@pawsnplay.com"
                  className="transition-colors duration-200 hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background/70 rounded"
                >
                  hello@pawsnplay.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className="size-4 shrink-0 text-background/75"
                  aria-hidden="true"
                />
                <a
                  href="tel:+234901234384"
                  className="tabular-nums transition-colors duration-200 hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background/70 rounded"
                >
                  +234 901234 384
                </a>
              </li>
              <li className="pt-1 text-xs text-background/70">
                Mon–Fri, 8:00 am – 5:00 pm
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          data-reveal
          className="flex flex-col items-center justify-between gap-4 border-t border-background/10 pt-6 sm:flex-row"
        >
          <p className="text-xs text-background/75">
            &copy; {new Date().getFullYear()} Paws n' Play. All rights reserved.
          </p>

          <button
            type="button"
            onClick={() => scrollToSection("hero")}
            className="group inline-flex items-center gap-2 rounded-full border border-background/20 px-4 py-2 text-xs font-medium text-background/85 transition-[background-color,color,border-color] duration-200 hover:border-background/40 hover:bg-background/10 hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background/70 cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp
              className="size-3.5 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
