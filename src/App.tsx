/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, useCallback } from "react";
import Lenis from "lenis";
import { DOMAINS } from "./constants";
import LandingSection from "./components/LandingSection";
import GraphView from "./components/GraphView";
import DomainSection from "./components/DomainSection";
import FullMeSection from "./components/FullMeSection";

// --- Character Components ---

function Cursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 pointer-events-none z-[100] mix-blend-difference"
      style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
    >
      <div className="-translate-x-1/2 -translate-y-1/2 transition-all duration-200 border-2 border-white w-4 h-4 rotate-45" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-white" />
    </div>
  );
}

function HUD() {
  return (
    <div className="fixed inset-0 pointer-events-none z-40 hidden md:block">
      {/* Top Right: Clock Removed */}
    </div>
  );
}

export default function App() {
  const [phase, setPhase] = useState<"landing" | "explorer">("landing");
  const [isScrolledPastHero, setIsScrolledPastHero] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const bottom = heroRef.current.getBoundingClientRect().bottom;
        setIsScrolledPastHero(bottom < 80);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    // Initial check
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [phase]);

  useEffect(() => {
    const lenis = new Lenis();
    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const [expandedDomains, setExpandedDomains] = useState<string[]>([
    "tech",
    "business-product",
    "finance",
  ]);

  useEffect(() => {
    if (expandedDomains.length > 0 && lenisRef.current) {
      // If we just added a domain, we might want to scroll to the most recently added one
      // but if we are initializing all of them, maybe we don't scroll?
      // For now, let's keep the scroll logic for when a user explicitly clicks to expand.
    }
  }, [expandedDomains]);

  const handleLandingComplete = useCallback(() => {
    setPhase("explorer");
    window.scrollTo(0, 0);
  }, []);

  const scrollToDomain = useCallback(
    (domain: any) => {
      if (!expandedDomains.includes(domain.id)) {
        setExpandedDomains((prev) => [...prev, domain.id]);
      }

      // Scroll behavior for manual clicks/selection from graph
      setTimeout(() => {
        const el = document.getElementById(`accordion-${domain.id}`);
        if (el && lenisRef.current) {
          lenisRef.current.scrollTo(el, {
            offset: -70,
            duration: 1.5,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          });
        }
      }, 100);
    },
    [expandedDomains],
  );

  if (phase === "landing") {
    return <LandingSection onComplete={handleLandingComplete} />;
  }

  return (
    <main className="relative bg-bg-dark selection:bg-black selection:text-white cursor-none">
      {/* Global Character Overlays */}
      <div className="fixed inset-0 pointer-events-none noise-overlay z-[60]" />
      <Cursor />

      {/* Technical HUD */}
      <HUD />

      {/* Fixed UI Overlays */}
      <div className="fixed top-0 left-0 right-0 z-50 p-6 pointer-events-none flex justify-between items-start transition-colors duration-300">
        <div
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className={`text-2xl md:text-4xl font-display uppercase tracking-tighter ${isScrolledPastHero ? "text-black" : "text-tech"} pointer-events-auto cursor-pointer transition-all duration-300 backdrop-blur-[20px] bg-white/15 px-2 py-1 -ml-2 -mt-1 rounded`}
        >
          KOMARAM CHARAN TEJA
        </div>
      </div>

      <div className="absolute top-0 right-0 z-50 p-6 pointer-events-none flex justify-end items-start w-full">
        <div className="flex items-center gap-2 md:gap-4">
          <button
            onClick={() => {
              const el = document.getElementById("about");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="text-[12px] md:text-[14px] font-mono font-black uppercase tracking-[0.2em] pointer-events-auto border-2 px-3 py-1.5 md:px-4 md:py-2 bg-white/10 backdrop-blur-md transition-all active:scale-95 text-tech border-tech hover:bg-tech hover:text-black"
          >
            About
          </button>
          <button
            onClick={() => {
              const el = document.getElementById("contact");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="text-[12px] md:text-[14px] font-mono font-black uppercase tracking-[0.2em] pointer-events-auto border-2 px-3 py-1.5 md:px-4 md:py-2 transition-all active:scale-95 border-tech hover:text-tech hover:bg-transparent bg-tech text-white"
          >
            Hire Me
          </button>
        </div>
      </div>

      {/* Interactive Explorer Section with Manifesto */}
      <section
        ref={heroRef}
        className="min-h-[100dvh] md:min-h-[800px] w-full bg-bg-dark border-y-4 border-black relative overflow-hidden flex flex-col justify-center"
      >
        {/* Unified Graph Background */}
        <div className="absolute inset-0 z-[6] hidden lg:block">
          <GraphView onSelect={scrollToDomain} />
        </div>

        {/* Pixel Art Programmer Image */}
        <div className="absolute bottom-4 right-4 md:bottom-8 md:right-8 w-[180px] sm:w-[240px] md:w-[400px] lg:w-[500px] z-[5] pointer-events-none opacity-100 transition-transform duration-700 hover:scale-105">
          {/* Note: Styled as a physical sticker to accommodate the JPEG background */}
          <div className="shadow-[8px_8px_0_0_rgba(0,0,0,1)] rotate-[-1deg]">
            <img
              src="/hero_programmer.jpeg"
              alt="Programmer with laptop"
              className="w-full h-auto border-2 lg:border-4 border-white"
              style={{ imageRendering: "pixelated" }}
            />
          </div>
        </div>

        {/* Manifesto Overlay Layer */}
        <div className="absolute inset-x-0 top-0 md:top-auto md:bottom-24 left-0 z-10 w-full lg:w-4/5 pb-28 sm:pb-32 md:pb-20 lg:pb-12 px-4 sm:px-8 md:px-12 lg:px-20 pointer-events-none flex flex-col justify-center md:justify-end min-h-full">
          <div className="max-w-4xl">
            {/* Editorial Branding Block */}
            <div className="mb-6 sm:mb-8 lg:mb-16 pointer-events-auto inline-block bg-tech p-3 sm:p-4 lg:p-6 border-2 lg:border-4 border-tech shadow-[8px_8px_0_0_rgba(0,0,0,1)] lg:shadow-[12px_12px_0_0_rgba(0,0,0,1)] -rotate-2">
              <div className="space-y-0 leading-[0.85] font-serif text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter text-black">
                <div className="block">ONE</div>
                <div className="block text-white italic">PROFESSIONAL.</div>
                <div className="block">MULTIPLE</div>
                <div className="block">PERSPECTIVES.</div>
              </div>
            </div>

            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-mono font-black leading-[1.1] uppercase tracking-tighter mb-4 text-black drop-shadow-[2px_2px_0_white] pointer-events-auto inline-block">
              I am{" "}
              <span className="text-tech italic bg-black text-white px-2">
                Wired
              </span>{" "}
              across more domains <br className="hidden md:block" /> than my
              degree suggests.
            </h2>

            <div className="pointer-events-auto">
              <p className="text-base sm:text-lg md:text-xl font-mono uppercase font-black leading-snug mb-4 text-black/80 max-w-[280px] sm:max-w-sm md:max-w-md lg:max-w-xl drop-shadow-[1px_1px_0_white]">
                Not because I couldn't choose, but because the{" "}
                <span className="underline decoration-tech decoration-4 underline-offset-4">
                  interesting problems
                </span>{" "}
                live at the intersection.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee Divider */}
      <div className="w-full bg-black py-1.5 overflow-hidden whitespace-nowrap">
        <div className="flex animate-marquee-fast font-mono text-[10px] font-black uppercase text-white tracking-[0.5em]">
          {Array(50)
            .fill("CHARAN TEJA · ")
            .map((text, i) => (
              <span key={i} className="px-4">
                {text}
              </span>
            ))}
        </div>
      </div>

      {/* Domain Accordion Sections */}
      <section className="w-full">
        {DOMAINS.map((domain) => (
          <div
            key={domain.id}
            id={`accordion-${domain.id}`}
            className="border-b border-black/10"
          >
            <button
              onClick={() => {
                if (expandedDomains.includes(domain.id)) {
                  setExpandedDomains((prev) =>
                    prev.filter((id) => id !== domain.id),
                  );
                } else {
                  setExpandedDomains((prev) => [...prev, domain.id]);
                }
              }}
              className="w-full py-1 md:py-1.5 px-6 flex items-center justify-between transition-all hover:px-10 group relative overflow-hidden"
              style={{ backgroundColor: domain.color }}
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity bg-white" />
              <div className="relative z-10 flex items-center gap-8">
                <span className="font-mono text-base text-black/50 font-black">
                  {DOMAINS.indexOf(domain) + 1}.
                </span>
                <h2
                  className="text-4xl md:text-6xl font-display uppercase text-black leading-none tracking-tighter glitch-hover"
                  data-text={domain.name}
                >
                  {domain.name}
                </h2>
              </div>
              <div className="relative z-10 flex items-center gap-4">
                <span className="font-mono text-sm uppercase tracking-widest text-black/60 font-black hidden md:block">
                  {domain.displayName || domain.name}
                </span>
                <div
                  className={`w-12 h-12 flex items-center justify-center border-4 border-black transition-transform duration-500 ${expandedDomains.includes(domain.id) ? "rotate-180" : ""}`}
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="black"
                    strokeWidth="4"
                    strokeLinecap="square"
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </div>
              </div>
            </button>
            <div
              className={`overflow-hidden transition-all duration-500 ease-in-out ${
                expandedDomains.includes(domain.id)
                  ? "max-h-[5000px] opacity-100"
                  : "max-h-0 opacity-0"
              }`}
              style={{ backgroundColor: domain.color }}
            >
              <div className="relative">
                <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
                <DomainSection domain={domain} />
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Final Bio Section */}
      <FullMeSection />

      {/* Footer / Copyright */}
      <footer className="py-24 border-t border-white/5 text-center px-6"></footer>
    </main>
  );
}
