"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

/* =============================================
   StatsBar — Impact metrics / statistics
   Each stat fades in with a stagger after the
   headline animation completes.
   ============================================= */

interface Stat {
  value: string;
  label: string;
}

const STATS: Stat[] = [
  { value: "98%", label: "Efficiency" },
  { value: "2.5s", label: "0-60 mph" },
  { value: "350+", label: "Horsepower" },
  { value: "120", label: "MPGe" },
];

export default function StatsBar() {
  const statsRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLDivElement>(".stat-item");

      gsap.fromTo(
        items,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.2,
          delay: 0.6, // start after headline animation
        }
      );
    },
    { scope: statsRef }
  );

  return (
    <div
      ref={statsRef}
      className="flex flex-wrap justify-center gap-8 sm:gap-14 mt-10"
    >
      {STATS.map((stat) => (
        <div
          key={stat.label}
          className="stat-item flex flex-col items-center opacity-0"
        >
          {/* Large value */}
          <span className="text-3xl sm:text-4xl font-extrabold text-accent">
            {stat.value}
          </span>
          {/* Label */}
          <span className="text-xs sm:text-sm uppercase tracking-widest text-muted mt-1">
            {stat.label}
          </span>
        </div>
      ))}
    </div>
  );
}
