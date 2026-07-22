"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ENTRIES = [
  { num: "01", src: "/section8/Rectangle 25352.png" },
  { num: "02", src: "/section8/Rectangle 25352-2.png" },
  { num: "03", src: "/section8/Rectangle 25352-4.png" },
  { num: "04", src: "/section8/Rectangle 25352-1.png" },
  { num: "05", src: "/section8/Rectangle 25352-1.png" },
  { num: "06", src: "/section8/Rectangle 25352-4.png" },
  { num: "07", src: "/section8/Rectangle 25352-6.png" },
  { num: "08", src: "/section8/Rectangle 25352-2.png" },
];

export default function SectionJournal() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Text smart-animates in
      gsap.from(".journal-head > *", {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 65%",
          once: true,
        },
      });

      // Cards appear one by one, right to left, dropping down
      const cards = gsap.utils.toArray<HTMLElement>(".journal-card");
      gsap.from([...cards].reverse(), {
        y: -60,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".journal-grid",
          start: "top 70%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full bg-white px-[7.5%] py-[80px]">
      {/* Header */}
      <div className="journal-head relative mb-[80px] flex items-start justify-between">
        <div>
          <h2 className="font-serif w-[522px] max-w-full text-[clamp(32px,3.6vw,52px)] leading-[1.04] tracking-[-1.04px] text-black">
            The thinking behind the work is often the part worth keeping.
          </h2>
          <p className="mt-[40px] w-[522px] max-w-full text-[18px] font-light leading-[1.6] tracking-[-0.36px] text-black opacity-80">
            A journal of observations, experiments, and quiet reflections from
            the studio covering branding, digital experiences, and the craft
            behind thoughtful design.
          </p>
        </div>
        <a
          href="#journal"
          className="group relative mt-[120px] flex h-[36px] w-[293px] shrink-0 items-center justify-center border border-[#eaeaea]/50 bg-white px-[18px] py-[8px]"
        >
          <span className="absolute left-[4px] top-[4px] size-[4px] bg-black" />
          <span className="absolute right-[4px] top-[4px] size-[4px] bg-black" />
          <span className="absolute bottom-[4px] left-[4px] size-[4px] bg-black" />
          <span className="absolute bottom-[4px] right-[4px] size-[4px] bg-black" />
          <span className="text-[18px] leading-none tracking-[-0.72px] text-black transition-opacity group-hover:opacity-60">
            Explore Journal
          </span>
        </a>
      </div>

      {/* Grid */}
      <div className="journal-grid grid grid-cols-4 gap-x-[12px] gap-y-[12px] max-lg:grid-cols-2">
        {ENTRIES.map((entry) => (
          <article
            key={entry.num}
            className="journal-card group relative h-[400px] cursor-pointer bg-white"
          >
            <div className="absolute left-1/2 top-1/2 h-[220px] w-[180px] -translate-x-1/2 -translate-y-1/2 overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={entry.src}
                alt={`Journal entry ${entry.num}`}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <p className="absolute bottom-[16px] left-[12px] text-[20px] leading-[1.6] tracking-[-0.4px] text-black opacity-80">
              {entry.num}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
