/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';

interface LandingSectionProps {
  onComplete: () => void;
}

const QUOTES = [
  { text: "jack of all trades" },
  { text: "master of none" },
  { text: "oftentimes better than" },
  { text: "master of one" }
];

function HollowText({ text }: { text: string }) {
  return (
    <>
      {text.split('').map((char, index) => {
        // Randomly choose ~15% of characters to be hollow
        // Seeded slightly by index to prevent too much flickering if re-rendered
        // but here we just want a "random" look
        const isHollow = (Math.sin(index * 1337) + 1) / 2 < 0.15 && char !== ' ';
        return (
          <span 
            key={index} 
            className={isHollow ? "text-transparent" : "text-tech"}
            style={isHollow ? { WebkitTextStroke: "1px #D08C60" } : {}}
          >
            {char}
          </span>
        );
      })}
    </>
  );
}

export default function LandingSection({ onComplete }: LandingSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const textRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        if (currentIndex < QUOTES.length - 1) {
          setCurrentIndex(prev => prev + 1);
        } else {
          // Final site entry transition
          gsap.timeline()
            .to(textRef.current, { scale: 1.5, opacity: 0, duration: 0.6, ease: "expo.in" })
            .to(containerRef.current, {
              y: '-100%',
              duration: 0.7,
              ease: "expo.inOut",
              onComplete: onComplete
            }, "-=0.3");
        }
      }
    });

    // Punky vertical reveal
    tl.fromTo(
      textRef.current,
      { y: 50, opacity: 0, rotateX: 45 },
      { y: 0, opacity: 1, rotateX: 0, duration: 0.35, ease: "expo.out" }
    ).to(
      textRef.current,
      { y: -50, opacity: 0, rotateX: -45, duration: 0.25, ease: "expo.in", delay: 0.5 }
    );

    return () => { tl.kill(); };
  }, [currentIndex, onComplete]);

  return (
    <section 
      ref={containerRef}
      className="fixed inset-0 z-50 bg-bg-dark flex flex-col items-center justify-center p-6"
    >
      <div className="noise-bg absolute inset-0 opacity-10 pointer-events-none" />
      
      <div className="relative h-64 w-full flex items-center justify-center overflow-hidden perspective-1000 text-center">
        <div 
          key={currentIndex}
          ref={textRef}
          className="font-display text-5xl md:text-6xl uppercase tracking-tighter leading-[0.8] w-full max-w-6xl pointer-events-none"
        >
          <HollowText text={QUOTES[currentIndex].text} />
        </div>
      </div>

      <div className="absolute bottom-24 flex flex-col items-center gap-4">
        <div className="flex gap-2">
          {QUOTES.map((_, i) => (
            <div 
              key={i} 
              className={`w-12 h-1 transition-all duration-500 ${i <= currentIndex ? 'bg-tech' : 'bg-tech/10'}`} 
            />
          ))}
        </div>
      </div>
    </section>
  );
}

