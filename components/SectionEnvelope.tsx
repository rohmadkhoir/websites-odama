"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const MINI_CARDS = ["/Project 4.png", "/Project 5.png", "/Project 6.png"];

export default function SectionEnvelope() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=220%",
          pin: true,
          scrub: 1,
        },
        defaults: { ease: "power2.inOut" },
      });

      // Cards drop into the envelope, one after another (36px offsets)
      tl.set(".env-text", { opacity: 0, y: 24 })
        .fromTo(
          ".env-card",
          { y: (i: number) => -320 - i * 36, opacity: 1 },
          { y: (i: number) => -10 - i * 36, duration: 1.2, stagger: 0.25 },
          0
        )
        // Once all the cards are inside, the rest of the text animates in
        .to(
          ".env-text",
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.12, ease: "power3.out" },
          2.0
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-white"
    >
      {/* Corner dots */}
      <div className="env-text absolute left-[7.5%] top-[80px] size-[8px] bg-[#111]" />
      <div className="env-text absolute right-[7.5%] top-[80px] size-[8px] bg-[#111]" />
      <div className="env-text absolute left-[7.5%] bottom-[120px] size-[8px] bg-[#111]" />
      <div className="env-text absolute right-[7.5%] bottom-[120px] size-[8px] bg-[#111]" />

      {/* Side labels */}
      <div className="absolute left-1/2 top-[calc(50%-46px)] flex w-[1208px] max-w-[88vw] -translate-x-1/2 -translate-y-1/2 items-center justify-between text-[18px] font-medium leading-[1.5] tracking-[-0.36px] text-black">
        <p className="env-text">Built across every layer</p>
        <p className="env-text">Curated work archive</p>
      </div>

      {/* Envelope — anchored to the exact center of the section */}
      <div className="absolute left-1/2 top-1/2 h-0 w-0">
        {/* Back of the envelope */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/figma/envelope-back.svg"
          alt=""
          className="absolute left-[-181.5px] top-[-171px] h-[103px] w-[363px] max-w-none"
        />

        {/* Mini project cards sliding in (they end up hidden behind the front) */}
        {MINI_CARDS.map((src, i) => (
          <div
            key={src}
            className="env-card absolute left-[-150px] top-[-70px] z-[5] aspect-[1440/675] w-[300px] overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.25)]"
            style={{ zIndex: 5 + (3 - i) }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" className="h-full w-full object-cover" />
          </div>
        ))}

        {/* Front of the envelope */}
        <div
          className="absolute left-[-181.5px] top-[-68px] z-10 h-[200px] w-[363px]"
          style={{
            backgroundImage:
              "linear-gradient(125deg, #1a1a1a 0%, #000000 100%)",
            boxShadow:
              "inset 2px 0px 10px 0px rgba(255,255,255,0.35), inset 0px 6px 6px 0px rgba(0,0,0,0.4), 0px 4px 4px 0px rgba(0,0,0,0.25)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/figma/envelope-logo.svg"
            alt=""
            className="absolute left-1/2 top-1/2 size-[44px] -translate-x-1/2 -translate-y-1/2"
          />
        </div>

        {/* Soft shadow under the envelope */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/figma/envelope-shadow.svg"
          alt=""
          className="absolute left-[-226px] top-[140px] w-[453px] max-w-none opacity-70"
        />
      </div>

      {/* Description */}
      <p className="env-text absolute bottom-[110px] left-1/2 w-[902px] max-w-[85vw] -translate-x-1/2 text-center text-[18px] font-light leading-[1.5] text-black">
        From early strategic thinking to visual identity, digital products, and
        brand systems, every project reflects the same deliberate process
        designed with clarity, shaped with care, and built to endure.
      </p>
    </section>
  );
}
