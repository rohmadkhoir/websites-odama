"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SectionAbout() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const zoomScale = () =>
        (Math.max(window.innerWidth, window.innerHeight) / 134) * 1.06;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=260%",
          pin: true,
          scrub: 1,
        },
        defaults: { ease: "power2.out" },
      });

      // Start: plain white screen with a single dot in the middle
      tl.set(".about-dot", { opacity: 0 })
        .set(".about-center-dot", { opacity: 1 })
        .set(".about-title", { clipPath: "inset(0 100% 0 0)" })
        .set(".about-highlight", { color: "#AEAEAE" })
        .set(".about-desc, .about-labels, .about-img", { opacity: 0, y: 24 })

        // The dot spreads into 4 different dots (runs together with the text)
        .to(".about-center-dot", { opacity: 0, duration: 0.08 }, 0.02)
        .fromTo(
          ".about-dot",
          { x: 0, y: 0, opacity: 1 },
          { x: 0, y: 0, opacity: 1, duration: 0.01 },
          0.02
        )
        .from(
          ".about-dot",
          {
            left: "50%",
            top: "50%",
            duration: 0.55,
            ease: "power3.inOut",
          },
          0.02
        )

        // Big title slides out horizontally, left to right
        .to(
          ".about-title",
          { clipPath: "inset(0 0% 0 0)", duration: 0.9, ease: "power2.inOut" },
          0.1
        )

        // Small description + the little image in the center appear together
        .to(".about-labels", { opacity: 1, y: 0, duration: 0.4 }, 0.45)
        .to(".about-img", { opacity: 1, y: 0, duration: 0.4 }, 0.5)
        .to(".about-desc", { opacity: 1, y: 0, duration: 0.4 }, 0.55)

        // Once all text is out, the highlighted text softly turns black
        .to(".about-highlight", { color: "#000000", duration: 0.5 }, 1.05)

        // Hold, then zoom the small image until it fills the screen (into section 3)
        .to(".about-fade-on-zoom", { opacity: 0, duration: 0.5 }, 1.7)
        .to(
          ".about-img",
          {
            scale: zoomScale,
            duration: 1.3,
            ease: "power2.in",
          },
          1.75
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative z-10 h-screen w-full overflow-hidden bg-white"
    >
      {/* Center dot (initial state) */}
      <div className="about-center-dot absolute left-1/2 top-1/2 size-[8px] -translate-x-1/2 -translate-y-1/2 bg-[#111]" />

      {/* 4 dots */}
      <div className="about-dot absolute left-[7.5%] top-[100px] size-[8px] -translate-x-1/2 -translate-y-1/2 bg-[#111]" />
      <div className="about-dot absolute left-[92.5%] top-[100px] size-[8px] -translate-x-1/2 -translate-y-1/2 bg-[#111]" />
      <div className="about-dot absolute left-[7.5%] top-[364px] size-[8px] -translate-x-1/2 -translate-y-1/2 bg-[#111]" />
      <div className="about-dot absolute left-[92.5%] top-[364px] size-[8px] -translate-x-1/2 -translate-y-1/2 bg-[#111]" />

      <div className="about-fade-on-zoom">
        {/* Big title */}
        <p className="about-title font-serif absolute left-1/2 top-[120px] w-[80%] max-w-[1152px] -translate-x-1/2 text-center text-[clamp(28px,3.6vw,52px)] leading-[1.04] tracking-[-1.04px] text-[#aeaeae]">
          We believe meaningful brands are built long before they are seen.
          Through strategy, identity, digital experiences, and thoughtful
          systems, we help{" "}
          <span className="about-highlight">
            ambitious companies express who they are with clarity, restraint
          </span>
          , and lasting purpose.
        </p>

        {/* Side labels */}
        <div className="about-labels absolute left-[40px] right-[40px] top-[calc(50%+107px)] flex -translate-y-1/2 items-center justify-between text-[18px] leading-[1.5] text-black">
          <p className="opacity-50">Thoughtful by design</p>
          <p className="opacity-50">Recent Explorations</p>
        </div>

        {/* Bottom description */}
        <p className="about-desc absolute left-1/2 top-[706px] w-[750px] max-w-[85%] -translate-x-1/2 text-center text-[18px] leading-[1.6] tracking-[-0.36px] text-black">
          Every project begins beneath the surface discovering what truly
          matters before shaping identities, experiences, and systems that
          remain relevant for years to come.
        </p>
      </div>

      {/* Small centered image — zooms to full screen into section 3 */}
      <div className="about-img absolute left-1/2 top-[calc(50%+107px)] size-[134px] -translate-x-1/2 -translate-y-1/2 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/lorre.png"
          alt="Lorre castle"
          className="h-full w-full object-cover object-[center_30%]"
        />
      </div>
    </section>
  );
}
