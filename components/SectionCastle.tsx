"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ShowreelOverlay from "./ShowreelOverlay";

gsap.registerPlugin(ScrollTrigger);

const CLIENT_LOGOS = [
  { src: "/logo-client/Logo 1.png", opacity: "opacity-20" },
  { src: "/logo-client/Logo 2.png", opacity: "opacity-80" },
  { src: "/logo-client/Logo 3.png", opacity: "opacity-100" },
  { src: "/logo-client/Logo 4.png", opacity: "opacity-80" },
  { src: "/logo-client/Logo 5.png", opacity: "opacity-20" },
];

export default function SectionCastle() {
  const sectionRef = useRef<HTMLElement>(null);
  const [showreelOpen, setShowreelOpen] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section 3 — text box grows from the center, stateofaidesign-style:
      // a thin line appears in the middle, stretches wide, then opens up.
      const boxTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".castle-s3",
          start: "top 55%",
          once: true,
        },
        defaults: { ease: "power3.inOut" },
      });

      boxTl
        .set(".s3-box", { width: 12, height: 12, opacity: 1 })
        .set(".s3-box-content", { opacity: 0 })
        .to(".s3-box", { width: 750, duration: 0.8 })
        .to(".s3-box", { height: 244, duration: 0.55 }, "-=0.1")
        .to(".s3-box-content", { opacity: 1, duration: 0.5 })
        .from(
          ".s3-el",
          { y: 18, opacity: 0, duration: 0.6, stagger: 0.12, ease: "power3.out" },
          "-=0.3"
        );

      // Section 4 — text first, then company logos, then the trusted badge
      const s4Tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".castle-s4",
          start: "top 60%",
          once: true,
        },
        defaults: { ease: "power3.out" },
      });

      s4Tl
        .from(".s4-text", { y: 30, opacity: 0, duration: 0.9 })
        .from(
          ".s4-logo",
          { y: 24, opacity: 0, duration: 0.7, stagger: 0.1 },
          "-=0.3"
        )
        .from(".s4-badge", { y: 20, opacity: 0, duration: 0.8 }, "-=0.2");

      // Slow parallax drift on the shared castle background
      gsap.to(".castle-bg-img", {
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full bg-[#010101]">
      {/* Shared castle background across sections 3 & 4 */}
      <div className="absolute inset-0 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/figma/castle-bg.png"
          alt=""
          className="castle-bg-img absolute left-1/2 top-0 h-[115%] w-full -translate-x-1/2 object-cover object-top"
        />
        {/* Fades to solid black entering section 5 */}
        <div className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-b from-transparent to-black" />
      </div>

      {/* ---------- Section 3 : showreel box ---------- */}
      <div className="castle-s3 relative flex h-screen items-center justify-center">
        <div className="s3-box relative overflow-hidden border border-[#0a0a0a] bg-black opacity-0 shadow-[0px_0px_60px_0px_rgba(0,0,0,0.2)]">
          <div className="s3-box-content relative h-[244px] w-[750px]">
            <div className="absolute left-[12px] top-[12px] size-[8px] bg-white" />
            <div className="absolute left-[730px] top-[12px] size-[8px] bg-white" />
            <div className="absolute left-[12px] top-[224px] size-[8px] bg-white" />
            <div className="absolute left-[730px] top-[224px] size-[8px] bg-white" />

            <p className="s3-el font-serif absolute left-[40px] top-[40px] w-[670px] text-[52px] leading-[1.04] tracking-[-2.08px] text-white">
              Every decision begins beneath the surface. Every outcome reflects{" "}
              <span className="text-[#aaff44]">thoughtful intent.</span>
            </p>

            <p className="s3-el absolute left-[40px] top-[174px] text-[18px] font-light leading-[1.6] text-white">
              See our process
            </p>

            <button
              type="button"
              aria-label="Play showreel"
              onClick={() => setShowreelOpen(true)}
              className="s3-el group absolute left-[682px] top-[172px] size-[32px] cursor-pointer"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/figma/s3-arrow.svg"
                alt=""
                className="absolute left-[4px] top-[5px] h-[21px] w-[24px] transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>
          </div>
        </div>
      </div>

      {/* ---------- Section 4 : clients ---------- */}
      <div className="castle-s4 relative flex h-screen flex-col justify-between overflow-hidden">
        <p className="s4-text mx-auto mt-[28vh] w-[750px] max-w-[85%] text-center text-[18px] leading-[1.5] text-white">
          We partner with founders, brands, and growing teams who value clarity
          over complexity. Together, we shape identities and digital
          experiences that earn trust, age gracefully, and remain meaningful
          long after launch.
        </p>

        <div className="mx-auto flex w-full max-w-[1360px] items-center justify-between gap-8 px-10">
          {CLIENT_LOGOS.map((logo, i) => (
            <div key={i} className={`s4-logo ${logo.opacity}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={logo.src}
                alt={`Client logo ${i + 1}`}
                className="h-[40px] w-auto max-w-[218px] object-contain"
              />
            </div>
          ))}
        </div>

        <div className="s4-badge mx-auto mb-[140px] mt-16 flex flex-col items-center gap-[10px]">
          <p className="text-center text-[16px] leading-[1.5] tracking-[-0.32px] text-white">
            Trusted by ambitious teams worldwide
          </p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/figma/trustpilot.svg"
            alt="Trustpilot"
            className="h-[49px] w-[200px]"
          />
        </div>
      </div>

      <ShowreelOverlay open={showreelOpen} onClose={() => setShowreelOpen(false)} />
    </section>
  );
}
