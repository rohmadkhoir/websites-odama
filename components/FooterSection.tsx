"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const MENU = [
  { label: "About us", accent: true },
  { label: "Our works" },
  { label: "Articles" },
  { label: "Carrer" },
  { label: "Contact us" },
  { label: "Archive" },
  { label: "Lorre lab" },
];

const HOLD_DURATION = 1.6; // seconds

export default function FooterSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const holdTween = useRef<gsap.core.Tween | null>(null);
  const clusterRef = useRef<HTMLDivElement>(null);
  const [holding, setHolding] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Overlap transition: the footer slides up over section 9
      gsap.from(sectionRef.current, {
        yPercent: -18,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "top top",
          scrub: true,
        },
      });

      // Menu bar drops in first, then the menu items follow
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 45%",
          once: true,
        },
        defaults: { ease: "power3.out" },
      });

      tl.from(".footer-card", { y: -80, opacity: 0, duration: 0.9 })
        .from(".footer-menu-label", { y: -14, opacity: 0, duration: 0.4 }, "-=0.4")
        .from(
          ".footer-menu-item",
          { y: -24, opacity: 0, duration: 0.5, stagger: 0.08 },
          "-=0.2"
        )
        .from(".footer-social", { y: 14, opacity: 0, duration: 0.5 }, "-=0.2")
        .from(
          ".footer-meta",
          { y: 20, opacity: 0, duration: 0.6, stagger: 0.08 },
          "-=0.3"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Press-and-hold — dither-style stepped rotation while "loading",
  // then continue the flow (back to the top of the site)
  const startHold = () => {
    setHolding(true);
    const cluster = clusterRef.current;
    if (!cluster) return;
    const state = { p: 0 };
    holdTween.current = gsap.to(state, {
      p: 1,
      duration: HOLD_DURATION,
      ease: "none",
      onUpdate() {
        // stepped, dithered rotation — snaps in 45° increments
        const step = Math.floor(state.p * 8) * 45;
        gsap.set(cluster, { rotation: step, scale: 1 + state.p * 0.25 });
      },
      onComplete() {
        setHolding(false);
        gsap.to(cluster, { rotation: "+=180", scale: 1, duration: 0.6 });
        window.scrollTo({ top: 0, behavior: "smooth" });
      },
    });
  };

  const cancelHold = () => {
    setHolding(false);
    holdTween.current?.kill();
    if (clusterRef.current) {
      gsap.to(clusterRef.current, { rotation: 0, scale: 1, duration: 0.4 });
    }
  };

  return (
    <section
      id="footer"
      ref={sectionRef}
      className="relative z-20 h-screen w-full overflow-hidden bg-black"
    >
      {/* Shader background */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/footer.png"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/30" />

      {/* Press and hold */}
      <div className="absolute left-[13%] top-[43%] flex w-[110px] flex-col items-center gap-[16px]">
        <button
          type="button"
          aria-label="Press and hold to continue"
          onPointerDown={startHold}
          onPointerUp={cancelHold}
          onPointerLeave={cancelHold}
          className="cursor-pointer select-none"
        >
          <div
            ref={clusterRef}
            className={`relative size-[56px] transition-opacity ${holding ? "opacity-100" : "opacity-90"}`}
          >
            {/* Dotted-circle cluster */}
            {Array.from({ length: 8 }).map((_, i) => {
              const angle = (i / 8) * Math.PI * 2;
              const r = 24;
              return (
                <span
                  key={i}
                  className="absolute size-[8px] bg-white"
                  style={{
                    left: `${28 + Math.cos(angle) * r - 4}px`,
                    top: `${28 + Math.sin(angle) * r - 4}px`,
                    transform: `rotate(${i % 2 ? 45 : 0}deg)`,
                  }}
                />
              );
            })}
          </div>
        </button>
        <p className="footer-meta text-center text-[16px] leading-[1.4] text-white">
          Press and hold
        </p>
      </div>

      {/* Black menu card */}
      <div className="footer-card absolute left-1/2 top-[28%] h-[476px] w-[369px] -translate-x-1/2 overflow-hidden border border-[#0a0a0a] bg-black shadow-[0px_20px_80px_0px_rgba(0,0,0,0.12)]">
        <div className="absolute left-[10px] top-[10px] size-[6px] bg-white" />
        <div className="absolute right-[10px] top-[10px] size-[6px] bg-white" />
        <div className="absolute bottom-[10px] left-[10px] size-[6px] bg-white" />
        <div className="absolute bottom-[10px] right-[10px] size-[6px] bg-white" />

        <div className="flex flex-col gap-[40px] px-[39px] pt-[25px]">
          <div className="flex flex-col gap-[20px]">
            <p className="footer-menu-label text-[12px] leading-[1.5] tracking-[-0.24px] text-white">
              Our menu
            </p>
            <nav className="flex flex-col gap-[8px]">
              {MENU.map((item) => (
                <a
                  key={item.label}
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className={`footer-menu-item font-serif text-[32px] leading-[1.04] tracking-[-0.64px] transition-colors duration-300 ${
                    item.accent
                      ? "text-[#aaff44]"
                      : "text-white hover:text-[#aaff44]"
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="footer-social flex flex-col gap-[8px]">
            <p className="text-[14px] leading-[1.5] tracking-[-0.28px] text-white">
              dont be lost contact with us
            </p>
            <div className="flex items-center gap-[8px]">
              {/* Instagram */}
              <a
                href="#"
                aria-label="Instagram"
                onClick={(e) => e.preventDefault()}
                className="flex size-[38px] items-center justify-center rounded-[40px] transition-colors hover:bg-white/10"
              >
                <span className="relative block size-[20px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/figma/ig-1.svg"
                    alt=""
                    className="absolute left-[2.5px] top-[2.5px] h-[15px] w-[15px] max-w-none"
                  />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/figma/ig-2.svg"
                    alt=""
                    className="absolute left-[6.1px] top-[5.2px] h-[8.7px] w-[8.8px] max-w-none"
                  />
                </span>
              </a>
              {/* LinkedIn */}
              <a
                href="#"
                aria-label="LinkedIn"
                onClick={(e) => e.preventDefault()}
                className="flex size-[38px] items-center justify-center rounded-[40px] transition-colors hover:bg-white/10"
              >
                <span className="relative block size-[20px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/figma/linkedin.svg"
                    alt=""
                    className="absolute left-[2.5px] top-[2.5px] h-[15px] w-[15px] max-w-none"
                  />
                </span>
              </a>
              {/* YouTube */}
              <a
                href="#"
                aria-label="YouTube"
                onClick={(e) => e.preventDefault()}
                className="flex size-[38px] items-center justify-center rounded-[40px] transition-colors hover:bg-white/10"
              >
                <span className="relative block size-[20px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/figma/youtube.svg"
                    alt=""
                    className="absolute left-[1.7px] top-[4.2px] h-[11.7px] w-[16.7px] max-w-none"
                  />
                </span>
              </a>
              {/* X / Twitter */}
              <a
                href="#"
                aria-label="X"
                onClick={(e) => e.preventDefault()}
                className="flex size-[38px] items-center justify-center rounded-[40px] transition-colors hover:bg-white/10"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/figma/x-twitter.svg"
                  alt=""
                  className="h-[20px] w-[20px] max-w-none"
                />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Contact meta */}
      <div className="footer-meta absolute bottom-[calc(50%-266px)] left-[41px] text-[16px] leading-[1.4] text-white">
        <p>Jakarta, Indonesia</p>
        <p>Available worldwide</p>
      </div>
      <div className="footer-meta absolute bottom-[calc(50%-266px)] right-[41px] text-right text-[16px] leading-[1.4] text-white">
        <p>hello@lorrestudio.com</p>
        <p>+62 812 3456 7890</p>
      </div>

      {/* Bottom row */}
      <p className="footer-meta absolute bottom-[48px] left-[41px] text-[18px] leading-[1.5] text-white">
        ©2026, LorreStd.
      </p>
      <div className="footer-meta absolute bottom-[48px] right-[41px] flex items-center gap-[24px] text-[18px] leading-[1.5] text-white">
        <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-[#aaff44]">
          Terms &amp; conditions
        </a>
        <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-[#aaff44]">
          Privacy policy
        </a>
      </div>
      <button
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="footer-meta absolute bottom-[40px] left-1/2 size-[32px] -translate-x-1/2 cursor-pointer transition-transform hover:-translate-y-1"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/figma/s3-arrow.svg"
          alt=""
          className="mx-auto h-[24px] w-[21px] -rotate-90"
        />
      </button>
    </section>
  );
}
