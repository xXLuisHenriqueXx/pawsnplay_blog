import { lazy, Suspense } from "react";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Navbar from "./components/Navbar";
import ScrollProgress from "./components/ui/ScrollProgress";
import { useSmoothScroll } from "./hooks/useSmoothScroll";

const PawCursor = lazy(() => import("./components/ui/PawCursor"));
const Shop = lazy(() => import("./components/Shop"));
const Services = lazy(() => import("./components/Services"));
const About = lazy(() => import("./components/About"));
const Blog = lazy(() => import("./components/Blog"));
const Team = lazy(() => import("./components/Team"));
const FAQ = lazy(() => import("./components/FAQ"));
const Contact = lazy(() => import("./components/Contact"));
const Footer = lazy(() => import("./components/Footer"));

function App() {
  useSmoothScroll();

  return (
    <>
      <ScrollProgress />
      <Suspense fallback={null}>
        <PawCursor />
      </Suspense>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Suspense
          fallback={<div className="min-h-150 w-full" aria-hidden="true" />}
        >
          <Shop />
        </Suspense>
        <Suspense
          fallback={<div className="min-h-125 w-full" aria-hidden="true" />}
        >
          <Services />
        </Suspense>
        <Suspense
          fallback={<div className="min-h-100 w-full" aria-hidden="true" />}
        >
          <About />
        </Suspense>
        <Suspense
          fallback={<div className="min-h-100 w-full" aria-hidden="true" />}
        >
          <Blog />
        </Suspense>
        <Suspense
          fallback={<div className="min-h-100 w-full" aria-hidden="true" />}
        >
          <Team />
        </Suspense>
        <Suspense
          fallback={<div className="min-h-100 w-full" aria-hidden="true" />}
        >
          <FAQ />
        </Suspense>
        <Suspense
          fallback={<div className="min-h-125 w-full" aria-hidden="true" />}
        >
          <Contact />
        </Suspense>
      </main>
      <Suspense
        fallback={
          <div className="min-h-80 w-full bg-foreground" aria-hidden="true" />
        }
      >
        <Footer />
      </Suspense>
    </>
  );
}

export default App;
