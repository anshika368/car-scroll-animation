"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/* =============================================
   ScrollContent — Extra scrollable sections
   below the hero that give room for the scroll
   animation and provide visual continuity.
   ============================================= */

gsap.registerPlugin(ScrollTrigger);

const FEATURES = [
  {
    title: "Aerodynamic Precision",
    description:
      "Every curve is sculpted to slice through air with minimal drag, boosting range and performance.",
  },
  {
    title: "Instant Torque Delivery",
    description:
      "Electric motors deliver maximum torque from zero RPM — feel the acceleration the moment you press the pedal.",
  },
  {
    title: "Intelligent Drive Modes",
    description:
      "Seamlessly switch between Comfort, Sport, and Eco modes. The car adapts suspension, throttle, and regen braking in real time.",
  },
];

export default function ScrollContent() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLDivElement>(".feature-card");

      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 80 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",   // trigger when card is 85% from top
              end: "top 50%",
              scrub: false,       // one-shot animation
              toggleActions: "play none none none",
            },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="min-h-[150vh] px-6 sm:px-12 py-24 max-w-5xl mx-auto"
    >
      {/* Section heading */}
      <h2 className="text-2xl sm:text-3xl font-bold text-center mb-16 tracking-wide">
        Built for the Future
      </h2>

      {/* Feature cards */}
      <div className="flex flex-col gap-16">
        {FEATURES.map((feature, i) => (
          <div
            key={i}
            className="feature-card rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm p-8 sm:p-12 opacity-0"
          >
            <h3 className="text-xl sm:text-2xl font-semibold mb-3 text-accent">
              {feature.title}
            </h3>
            <p className="text-muted text-sm sm:text-base leading-relaxed max-w-2xl">
              {feature.description}
            </p>
          </div>
        ))}
      </div>

      {/* Spacer for additional scroll room */}
      <div className="h-40" />
    </section>
  );
}
