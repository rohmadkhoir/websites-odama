"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PixelBlast from "./PixelBlast";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.inOut" } });

      // Initial state: plain screen, tiny black square in the middle
      tl.set(".hero-video-layer", { opacity: 0 })
        .set(".hero-side-text", { opacity: 0, y: 12 })
        .set(".hero-box", { width: 24, height: 24, opacity: 1 })
        .set(".hero-box-inner", { opacity: 0 })
        .set(".hero-corner", { opacity: 0 })
        .set(".hero-el", { opacity: 0, y: 26 })
        // Box grows from a small square into the full content box
        .to(".hero-box", { width: 598, height: 240, duration: 0.9, delay: 0.5 })
        .to(".hero-box", { height: 539, duration: 0.7 }, "-=0.15")
        // Reveal the video behind while the box settles
        .to(".hero-video-layer", { opacity: 1, duration: 1.2, ease: "power2.out" }, "-=0.6")
        .to(".hero-box-inner", { opacity: 1, duration: 0.4 }, "-=0.5")
        .to(".hero-corner", { opacity: 1, duration: 0.4, stagger: 0.05 }, "<")
        // Texts appear one after another, very smooth
        .to(
          ".hero-el",
          { opacity: 1, y: 0, duration: 0.9, stagger: 0.14, ease: "power3.out" },
          "-=0.2"
        )
        .to(".hero-side-text", { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 }, "-=0.6");

      // Subtle parallax as section 2 scrolls over the hero
      gsap.to(".hero-parallax", {
        yPercent: -12,
        opacity: 0.35,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-[#010101]"
    >
      <div className="hero-parallax absolute inset-0">
        {/* Layer 1 — background video */}
        <div className="hero-video-layer absolute inset-0">
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src="/Hero-video-1.mp4"
            autoPlay
            muted
            loop
            playsInline
          />
          {/* Pixel-blast interactive layer */}
          <PixelBlast className="absolute inset-0" />
        </div>

        {/* Top text */}
        <p className="hero-side-text absolute left-1/2 top-[80px] -translate-x-1/2 whitespace-nowrap text-center text-[16px] leading-[1.4] tracking-[-0.32px] text-white">
          Jakarta, GMT+7 · Working quietly with brands worldwide.
        </p>

        {/* Content box */}
        <div className="hero-box absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 overflow-hidden bg-black shadow-[0px_0px_60px_0px_rgba(0,0,0,0.3)]">
          <div className="hero-box-inner relative h-[539px] w-[598px]">
            {/* Corner squares */}
            <div className="hero-corner absolute left-[12px] top-[12px] size-[8px] bg-white" />
            <div className="hero-corner absolute left-[578px] top-[12px] size-[8px] bg-white" />
            <div className="hero-corner absolute left-[12px] top-[519px] size-[8px] bg-white" />
            <div className="hero-corner absolute left-[578px] top-[519px] size-[8px] bg-white" />

            {/* Green badge with brand logo */}
            <div className="hero-el absolute left-1/2 top-px flex -translate-x-1/2 flex-col items-start bg-[#aaff44] px-[20px] py-[10px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo-brand.png"
                alt="Lorre"
                className="h-[20px] w-[77px] object-contain"
              />
            </div>

            {/* Title */}
            <p className="hero-el font-serif absolute left-1/2 top-[101px] w-[518px] -translate-x-1/2 text-center text-[68px] leading-none tracking-[-2.72px] text-white [text-shadow:0px_4px_4px_rgba(0,0,0,0.25)]">
              We build brands with <span className="text-[#aaff44]">depth, clarity</span>
              , and quiet confidence.
            </p>

            {/* Description */}
            <p className="hero-el absolute left-1/2 top-[325px] w-[518px] -translate-x-1/2 text-center text-[18px] font-light leading-[1.6] text-white opacity-80">
              We create thoughtful identities, digital experiences, and visual
              systems that feel unmistakably human today and remain meaningful
              long after trends disappear.
            </p>

            {/* Button */}
            <a
              href="#footer"
              className="hero-el group absolute left-[40px] top-[452px] flex w-[518px] items-center justify-between border border-[#0a0a0a] py-[10px] pl-[20px] pr-[12px] [background-image:linear-gradient(95deg,#0a0a0a_0%,#000_100%)] shadow-[inset_0px_3px_6px_0px_rgba(255,255,255,0.03)]"
            >
              <span className="text-[18px] font-medium leading-[1.5] tracking-[-0.72px] text-white">
                Start something meaningful
              </span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/figma/hero-arrow.svg"
                alt=""
                className="h-[21px] w-[24px] transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </div>
        </div>

        {/* Bottom text */}
        <p className="hero-side-text absolute bottom-[80px] left-1/2 -translate-x-1/2 whitespace-nowrap text-center text-[16px] leading-[1.4] tracking-[-0.32px] text-white">
          Built quietly. Remembered for years.
        </p>
      </div>
    </section>
  );
}
