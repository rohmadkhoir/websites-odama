"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Stacked photos that spread apart as you scroll
const PHOTOS = [
  { src: "/section8/Rectangle 25352.png", x: -34, y: -26, s: 1.15, r: -6 },
  { src: "/section8/Rectangle 25352-1.png", x: 34, y: -24, s: 0.95, r: 5 },
  { src: "/section8/Rectangle 25352-2.png", x: -22, y: 22, s: 1.05, r: 4 },
  { src: "/section8/Rectangle 25352-3.png", x: 24, y: 24, s: 1.25, r: -4 },
  { src: "/section8/Rectangle 25352-4.png", x: -10, y: -34, s: 0.85, r: 7 },
  { src: "/section8/Rectangle 25352-5.png", x: 10, y: 32, s: 0.9, r: -7 },
  { src: "/section8/Rectangle 25352-6.png", x: 0, y: 0, s: 1.35, r: 0 },
];

export default function SectionPartners() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Texts appear smoothly on enter
      gsap.from(".partners-label > *", {
        y: 20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
          once: true,
        },
      });
      gsap.from(".partners-quote", {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".partners-quote",
          start: "top 85%",
          once: true,
        },
      });

      // Photos spread in size and position, following the scroll
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=160%",
          pin: true,
          scrub: 1,
        },
      });

      PHOTOS.forEach((p, i) => {
        tl.fromTo(
          `.partner-photo-${i}`,
          { xPercent: -50, yPercent: -50, x: 0, y: 0, scale: 0.55, rotation: 0 },
          {
            x: () => (p.x / 100) * window.innerWidth,
            y: () => (p.y / 100) * window.innerHeight,
            scale: p.s,
            rotation: p.r,
            ease: "power2.out",
            duration: 1,
          },
          0
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-white"
    >
      {/* Spreading photos */}
      {PHOTOS.map((p, i) => (
        <div
          key={i}
          className={`partner-photo-${i} absolute left-1/2 top-1/2 h-[220px] w-[180px] overflow-hidden`}
          style={{ zIndex: i === 6 ? 2 : 1 }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={p.src}
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
      ))}

      {/* Center label */}
      <div className="partners-label absolute left-1/2 top-[calc(50%-66px)] z-10 flex -translate-x-1/2 -translate-y-1/2 items-center gap-[20px]">
        <p className="whitespace-nowrap text-[18px] leading-[1.5] tracking-[-0.36px] text-black">
          Words from partners
        </p>
        <div className="h-[27px] w-[22px] overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/section8/Rectangle 25352-7.png"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
        <p className="whitespace-nowrap text-[18px] leading-[1.5] tracking-[-0.36px] text-black">
          Trusted reflections
        </p>
      </div>

      {/* Quote */}
      <p className="partners-quote font-serif absolute bottom-[64px] left-1/2 z-10 w-[902px] max-w-[85vw] -translate-x-1/2 text-center text-[clamp(30px,3.6vw,52px)] leading-[1.2] tracking-[-1.04px] text-black">
        The best partnerships are built quietly, with clarity, care, and trust
        that lasts beyond the project itself.
      </p>
    </section>
  );
}
