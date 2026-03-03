"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/* =============================================
   CarScrollAnimation — Full reference-matching
   scroll-driven animation.
   
   Layout:
   - 200vh tall section for scroll room
   - Sticky track (100vh) centered vertically
   - Dark road strip with car moving left→right
   - Green trail grows behind the car
   - "WELCOME ITZFIZZ" letters reveal as car passes
   - 4 colored stat cards fade in at scroll points
   ============================================= */

gsap.registerPlugin(ScrollTrigger);

/* ---------- Stat card data ---------- */
const STATS = [
  {
    id: "box1",
    value: "58%",
    label: "Increase in pick up point use",
    position: "top-[5%] right-[30%]",
    bg: "bg-[#def54f]",
    text: "text-[#111]",
  },
  {
    id: "box2",
    value: "23%",
    label: "Decreased in customer phone calls",
    position: "bottom-[5%] right-[35%]",
    bg: "bg-[#6ac9ff]",
    text: "text-[#111]",
  },
  {
    id: "box3",
    value: "27%",
    label: "Increase in pick up point use",
    position: "top-[5%] right-[10%]",
    bg: "bg-[#333]",
    text: "text-white",
  },
  {
    id: "box4",
    value: "40%",
    label: "Decreased in customer phone calls",
    position: "bottom-[5%] right-[12.5%]",
    bg: "bg-[#fa7328]",
    text: "text-[#111]",
  },
];

const HEADLINE = "WELCOME ITZFIZZ";

export default function CarScrollAnimation() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const carRef = useRef<HTMLImageElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const lettersRef = useRef<(HTMLSpanElement | null)[]>([]);
  const valueTextRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!carRef.current || !trailRef.current || !valueTextRef.current) return;

    const car = carRef.current;
    const trail = trailRef.current;
    const letters = lettersRef.current.filter(Boolean) as HTMLSpanElement[];
    const valueText = valueTextRef.current;

    /* Measure letter positions relative to the value-add container */
    const valueRect = valueText.getBoundingClientRect();
    const letterOffsets = letters.map((l) => l.offsetLeft);

    const roadWidth = window.innerWidth;
    const carWidth = 150;
    const endX = roadWidth - carWidth;

    /* --- Main car scroll animation --- */
    gsap.to(car, {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
        pin: ".track",
      },
      x: endX,
      ease: "none",
      onUpdate: function () {
        /* Reveal letters when the car passes over them */
        const carX = (gsap.getProperty(car, "x") as number) + carWidth / 2;
        letters.forEach((letter, i) => {
          const letterX = valueRect.left + letterOffsets[i];
          letter.style.opacity = carX >= letterX ? "1" : "0";
        });
        /* Grow the green trail behind the car */
        gsap.set(trail, { width: gsap.getProperty(car, "x") as number });
      },
    });

    /* --- Stat cards fade in at staggered scroll points --- */
    const scrollStarts = [400, 600, 800, 1000];
    const scrollEnds = [600, 800, 1000, 1200];

    STATS.forEach((stat, i) => {
      gsap.to(`#${stat.id}`, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: `top+=${scrollStarts[i]} top`,
          end: `top+=${scrollEnds[i]} top`,
          scrub: true,
        },
        opacity: 1,
      });
    });

    /* Cleanup on unmount */
    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <div ref={sectionRef} className="section relative h-[200vh] bg-[#121212]">
      {/* Sticky track — stays centered while scrolling */}
      <div className="track sticky top-0 h-screen w-full flex items-center justify-center bg-[#d1d1d1]">
        {/* Road strip */}
        <div className="road relative w-screen h-[200px] bg-[#1e1e1e] overflow-hidden">
          {/* Green trail behind car */}
          <div
            ref={trailRef}
            className="absolute top-0 left-0 h-[200px] bg-[#45db7d] z-[1] w-0"
          />

          {/* WELCOME ITZFIZZ text on the road */}
          <div
            ref={valueTextRef}
            className="absolute top-[15%] left-[5%] z-[5] flex gap-[0.3rem] text-[8rem] font-bold leading-none"
          >
            {HEADLINE.split("").map((char, i) => (
              <span
                key={i}
                ref={(el) => { lettersRef.current[i] = el; }}
                className="opacity-0 text-[#111] transition-none"
                style={{ minWidth: char === " " ? "2rem" : undefined }}
              >
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </div>

          {/* Car image */}
          <Image
            ref={carRef}
            src="/image.png"
            alt="car"
            width={300}
            height={200}
            priority
            className="absolute top-0 left-0 h-[200px] w-auto z-10 object-contain"
          />
        </div>

        {/* Stat cards — positioned absolutely in the track */}
        {STATS.map((stat) => (
          <div
            key={stat.id}
            id={stat.id}
            className={`absolute ${stat.position} ${stat.bg} ${stat.text} opacity-0 rounded-xl p-8 z-[5] flex flex-col items-start gap-1`}
          >
            <span className="text-[58px] font-semibold leading-none">
              {stat.value}
            </span>
            <span className="text-lg">{stat.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
