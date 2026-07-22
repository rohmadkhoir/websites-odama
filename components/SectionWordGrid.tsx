"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// 8 rows × 20 columns — row 4 hides "work with us" (columns 4–13)
const ROWS = [
  "quitecraftclearthink",
  "clearthinkiwithdepth",
  "depthclaritytimeless",
  "letsworkwithusfornow",
  "collaboratewithlorre",
  "startwithlorrestudio",
  "letsbuildwithusagain",
  "readytoworkwithlorre",
];

const HIGHLIGHT_ROW = 3;
const HIGHLIGHT_START = 4;
const HIGHLIGHT_END = 13;

const ALPHABET = "abcdefghijklmnopqrstuvwxyz";
const randChar = () => ALPHABET[Math.floor(Math.random() * ALPHABET.length)];

export default function SectionWordGrid() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const letters = Array.from(
      section.querySelectorAll<HTMLElement>(".wordgrid-letter")
    );
    const finals = letters.map((el) => el.dataset.char ?? "");
    let ambient: ReturnType<typeof setInterval> | null = null;

    const ctx = gsap.context(() => {
      gsap.from(".wordgrid-intro", {
        y: 24,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: section, start: "top 70%", once: true },
      });

      // Glitch scramble: every letter cycles randomly, then settles
      ScrollTrigger.create({
        trigger: section,
        start: "top 65%",
        once: true,
        onEnter: () => {
          letters.forEach((el, i) => {
            const settleAt = 0.6 + Math.random() * 1.4;
            const state = { t: 0 };
            gsap.to(state, {
              t: 1,
              duration: settleAt,
              ease: "none",
              onUpdate() {
                el.textContent = randChar();
              },
              onComplete() {
                el.textContent = finals[i];
                gsap.fromTo(
                  el,
                  { opacity: 0.2 },
                  { opacity: 1, duration: 0.3 }
                );
              },
            });
          });

          // Ambient glitch: random letters keep flickering occasionally
          ambient = setInterval(() => {
            const pool = letters
              .map((el, i) => ({ el, i }))
              .filter(() => Math.random() < 0.02);
            pool.forEach(({ el, i }) => {
              const isHighlight = el.dataset.hl === "1";
              if (isHighlight) return;
              el.textContent = randChar();
              setTimeout(() => {
                el.textContent = finals[i];
              }, 120 + Math.random() * 220);
            });
          }, 400);
        },
      });
    }, section);

    return () => {
      if (ambient) clearInterval(ambient);
      ctx.revert();
    };
  }, []);

  const scrollToContact = () => {
    document
      .getElementById("footer")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-white px-[40px] py-[80px]"
    >
      {/* Corner dots */}
      <div className="absolute left-[40px] top-[80px] size-[12px] bg-[#111]" />
      <div className="absolute right-[40px] top-[80px] size-[12px] bg-[#111]" />
      <div className="absolute bottom-[80px] left-[40px] size-[12px] bg-[#111]" />
      <div className="absolute bottom-[80px] right-[40px] size-[12px] bg-[#111]" />

      <p className="wordgrid-intro mx-auto mb-[60px] w-[598px] max-w-[80vw] text-center text-[18px] font-light leading-[1.5] text-black">
        From first direction to final detail, Lorre keeps the process human,
        precise, and grounded in lasting relevance.
      </p>

      <div className="mx-auto flex max-w-[1280px] flex-col gap-[10px]">
        {ROWS.map((row, r) => (
          <div key={r} className="relative flex items-center justify-between">
            {/* Black bar behind the highlighted phrase */}
            {r === HIGHLIGHT_ROW && (
              <button
                type="button"
                onClick={scrollToContact}
                aria-label="Work with us — go to contact"
                className="absolute top-1/2 z-0 h-[74px] -translate-y-1/2 cursor-pointer bg-black transition-colors duration-300 hover:bg-[#1c1c1c]"
                style={{
                  left: `${(HIGHLIGHT_START / 20) * 100 - 1}%`,
                  width: `${((HIGHLIGHT_END - HIGHLIGHT_START + 1) / 20) * 100 + 2}%`,
                }}
              />
            )}
            {row.split("").map((char, c) => {
              const hl =
                r === HIGHLIGHT_ROW &&
                c >= HIGHLIGHT_START &&
                c <= HIGHLIGHT_END;
              return (
                <span
                  key={c}
                  data-char={char}
                  data-hl={hl ? "1" : "0"}
                  onClick={hl ? scrollToContact : undefined}
                  className={`wordgrid-letter font-serif relative z-10 flex-1 text-center text-[clamp(24px,3.6vw,52px)] leading-[1.04] tracking-[-1.04px] ${
                    hl
                      ? "cursor-pointer text-[#aaff44]"
                      : "text-black opacity-50"
                  }`}
                >
                  {char}
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}
