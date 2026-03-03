"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/* =============================================
   CarVisual — Main scroll-driven visual element
   The car placeholder translates horizontally
   and scales up as the user scrolls, creating
   a dynamic parallax-like movement.
   ============================================= */

// Register the ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

export default function CarVisual() {
  const carRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!carRef.current) return;

      /* --- Set initial position: off-screen left --- */
      gsap.set(carRef.current, {
        x: "-110vw",   // start fully off-screen left
        opacity: 1,
        rotate: 90,    // rotated so car faces right (top-down view)
      });

      /* --- Scroll-driven: car crosses left → right → exits right ---
         The animation is split into a timeline so the car:
         1. Enters from the left edge
         2. Passes through the center
         3. Exits off the right edge
         `scrub: 1` keeps it locked to scroll progress. */
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: "top top",
          end: "+=200%",       // two full viewports of scroll distance
          scrub: 1,
          pin: false,
          // markers: true,    // uncomment for debugging
        },
      });

      tl.to(carRef.current, {
        x: "0vw",              // drive to center
        ease: "none",
        duration: 1,
      })
      .to(carRef.current, {
        x: "110vw",            // drive off-screen right
        ease: "none",
        duration: 1,
      });
    },
    { scope: wrapperRef }
  );

  return (
    <div ref={wrapperRef} className="relative mt-12 overflow-visible">
      {/* Car image — scroll-driven: crosses left to right */}
      <div
        ref={carRef}
        className="relative w-full max-w-2xl mx-auto drop-shadow-[0_0_40px_rgba(230,57,70,0.2)]"
      >
        <Image
          src="/image.png"
          alt="Luxury car — top-down view"
          width={4000}
          height={2400}
          priority
          className="w-full h-auto object-contain"
        />
      </div>
    </div>
  );
}
