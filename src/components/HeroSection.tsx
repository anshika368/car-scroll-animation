"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HeroHeadline from "./HeroHeadline";
import StatsBar from "./StatsBar";
import CarVisual from "./CarVisual";

/* =============================================
   HeroSection — Full-screen pinned hero
   Wraps the headline, stats, and car visual.
   The entire section is pinned while the car
   animates on scroll.
   ============================================= */

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      /* Pin the hero section so it stays visible
         while the user scrolls through the trigger area */
      ScrollTrigger.create({
        trigger: heroRef.current,
        start: "top top",
        end: "+=100%",        // pin for one full viewport of scroll
        pin: true,
        pinSpacing: true,
      });

      /* Fade in a subtle dark overlay as user scrolls
         to create depth and transition out of the hero */
      gsap.fromTo(
        overlayRef.current,
        { opacity: 0 },
        {
          opacity: 0.6,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "+=100%",
            scrub: 1,
          },
        }
      );
    },
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      className="relative h-screen w-full overflow-x-clip flex flex-col items-center justify-center px-6"
    >
      {/* Background gradient accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-accent/5 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-accent/3 blur-[100px]" />
      </div>

      {/* Scroll-driven dark overlay */}
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-black pointer-events-none z-10 opacity-0"
      />

      {/* Content */}
      <div className="relative z-20 flex flex-col items-center">
        <HeroHeadline />
        <StatsBar />
        <CarVisual />

        {/* Scroll cue */}
        <div className="mt-14 flex flex-col items-center animate-bounce">
          <span className="text-xs uppercase tracking-[0.3em] text-muted mb-2">
            Scroll
          </span>
          <svg
            className="w-5 h-5 text-muted"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </section>
  );
}
