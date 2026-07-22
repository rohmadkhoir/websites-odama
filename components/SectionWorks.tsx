"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SectionWorks() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header reveal
      gsap.from(".works-header > *", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".works-header",
          start: "top 70%",
          once: true,
        },
      });

      // Card stack — fourmula.ai style
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".works-stage",
          start: "top top",
          end: "+=400%",
          pin: true,
          scrub: 1,
        },
        defaults: { ease: "power1.inOut" },
      });

      tl.set(".works-card-5, .works-card-6", { yPercent: 130 })

        // Card project 4: full frame → shrinks and rotates 10deg
        .to(".works-card-4", { scale: 0.55, rotation: 10, duration: 1 }, 0.4)
        // Card project 5 follows, same move but -10deg
        .to(".works-card-5", { yPercent: 0, duration: 1 }, 0.5)
        .to(".works-card-5", { scale: 0.55, rotation: -10, duration: 1 }, 1.7)
        // Card project 6, back to 10deg
        .to(".works-card-6", { yPercent: 0, duration: 1 }, 1.8)
        // Background turns white while project 6 is full frame
        .to(".works-stage", { backgroundColor: "#ffffff", duration: 0.8 }, 2.9)
        .to(".works-card-6", { scale: 0.55, rotation: 10, duration: 1 }, 3.0)

        // All cards line up, overlapping ~36px, and sink toward the envelope
        .to(
          ".works-card",
          { rotation: 0, scale: 0.28, duration: 1, ease: "power2.inOut" },
          4.2
        )
        .to(".works-card-4", { y: -36, duration: 1 }, 4.2)
        .to(".works-card-6", { y: 36, duration: 1 }, 4.2)
        .to(
          ".works-card",
          { yPercent: 90, opacity: 0, duration: 0.8, stagger: 0.08, ease: "power2.in" },
          5.2
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full bg-[#010101]">
      {/* Header */}
      <div className="works-header relative flex min-h-[80vh] items-start justify-between gap-10 px-10 pt-[120px] pb-[60px]">
        <p className="mt-6 text-[18px] leading-[1.5] tracking-[-0.36px] text-white">
          Selected work
        </p>
        <div className="flex w-[750px] max-w-[62vw] flex-col gap-[30px]">
          <p className="font-serif text-[clamp(30px,3.6vw,52px)] leading-[1.04] tracking-[-1.04px] text-white">
            A collection of identities and digital experiences shaped through
            clarity, restraint, and thoughtful execution designed to remain
            relevant long after trends have passed.
          </p>
          <p className="text-[18px] font-light leading-[1.6] tracking-[-0.36px] text-white opacity-80">
            Every project begins by understanding what matters beneath the
            surface. From strategy and visual identity to websites and digital
            products, our work is guided by purpose, refined through
            collaboration, and crafted with lasting intention.
          </p>
        </div>
      </div>

      {/* Pinned card stage */}
      <div className="works-stage relative h-screen w-full overflow-hidden bg-[#010101]">
        {/* Project 4 — plain background asset, text overlaid */}
        <div className="works-card works-card-4 absolute left-1/2 top-1/2 aspect-[1440/675] w-[96vw] max-w-[1440px] -translate-x-1/2 -translate-y-1/2 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/Project 4.png"
            alt="Telan wellness"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-x-[2.8%] top-[8%] flex items-start justify-between text-[clamp(11px,1.4vw,20px)] leading-[1.5] tracking-[-0.4px] text-white">
            <p>2026</p>
            <p>Montreal, Canada</p>
            <p>Branding, Website, Development</p>
          </div>
          <p className="font-serif absolute bottom-[8%] left-[2.8%] whitespace-nowrap text-[clamp(36px,5.5vw,80px)] leading-[1.2] tracking-[-3.2px] text-white">
            Telan wellness
          </p>
          <p className="absolute bottom-[9%] right-[2.8%] w-[31%] text-[clamp(10px,1.25vw,18px)] font-light leading-[1.6] tracking-[-0.36px] text-white opacity-80">
            Telan is a wellness and health product platform built around a
            simple truth: small habits create lasting change, and feeling
            better shouldn&apos;t be complicated.
          </p>
        </div>

        {/* Project 5 — text baked into the asset */}
        <div className="works-card works-card-5 absolute left-1/2 top-1/2 aspect-[1440/675] w-[96vw] max-w-[1440px] -translate-x-1/2 -translate-y-1/2 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/Project 5.png"
            alt="Still jewelry"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>

        {/* Project 6 */}
        <div className="works-card works-card-6 absolute left-1/2 top-1/2 aspect-[1440/675] w-[96vw] max-w-[1440px] -translate-x-1/2 -translate-y-1/2 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/Project 6.png"
            alt="Nyra recovery"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
