"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

/* =============================================
   HeroHeadline — Staggered letter-spaced title
   Animates each letter with a fade-in + upward
   slide on initial mount.
   ============================================= */

const HEADLINE_TEXT = "W E L C O M E  I T S F I Z Z";

export default function HeroHeadline() {
  const containerRef = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      // Select every .letter span inside the heading
      const letters = gsap.utils.toArray<HTMLSpanElement>(".letter");

      gsap.fromTo(
        letters,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.04, // staggered reveal for premium feel
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <h1
      ref={containerRef}
      className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-[0.35em] text-center select-none"
    >
      {HEADLINE_TEXT.split("").map((char, i) => (
        <span
          key={i}
          className="letter inline-block opacity-0"
          style={{ minWidth: char === " " ? "0.5em" : undefined }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </h1>
  );
}
