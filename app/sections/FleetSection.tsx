"use client";

import { useRef, useEffect, useState } from "react";
import { CARS } from "../data";
import { CarCard } from "./CarCard";


// ─── DATA ────────────────────────────────────────────────



// ─── INTERSECTION OBSERVER HOOK ──────────────────────────
function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

// ─── CAR CARD ────────────────────────────────────────────


// ─── MAIN SECTION ────────────────────────────────────────
export default function FleetSection() {
  const { ref, inView } = useInView(0.05);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener("scroll", checkScroll);
    checkScroll();
    return () => el.removeEventListener("scroll", checkScroll);
  }, []);

  const scroll = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === "right" ? 400 : -400, behavior: "smooth" });
  };

  return (
    <section
      ref={ref}
      className="bg-[#0a0a0a] py-20 lg:py-28 border-t border-white/5 overflow-hidden"
    >
      <div className="max-w-[1300px] mx-auto px-6 lg:px-16 xl:px-24">

        {/* ── Header row ── */}
        <div className="flex items-end justify-between gap-6 mb-12">
          {/* Left: label + heading + desc */}
          <div
            className="transition-all duration-700"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translateY(0)" : "translateY(24px)",
            }}
          >
            <div className="flex items-center gap-2 mb-5">
              <span className="w-4 h-px bg-white/40" />
              <span className="text-white/50 text-[10px] tracking-[0.3em] uppercase">
                Our Fleet
              </span>
            </div>

            <h2
              className="text-white font-bold leading-[1.08] mb-4 italic"
              style={{
               
                fontSize: "clamp(26px, 3.5vw, 46px)",
              }}
            >
              Browse Our Elite Fleet
            </h2>

            <p className="text-white/45 text-[13px] leading-[1.85] max-w-sm">
              From high-performance sport cars to refined executive
              <br className="hidden md:block" />
              saloons, our fleet fits every journey and lifestyle.
            </p>
          </div>

          {/* Right: arrows */}
          <div
            className="flex items-center gap-3 flex-shrink-0 transition-all duration-700"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translateY(0)" : "translateY(24px)",
              transitionDelay: "0.15s",
            }}
          >
            <button
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all duration-200 ${
                canScrollLeft
                  ? "border-white/30 text-white hover:bg-white hover:text-black cursor-pointer"
                  : "border-white/10 text-white/20 cursor-not-allowed"
              }`}
              aria-label="Previous"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <button
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              className={`w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200 ${
                canScrollRight
                  ? "bg-white text-black hover:bg-white/85 cursor-pointer"
                  : "bg-white/15 text-white/30 cursor-not-allowed"
              }`}
              aria-label="Next"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* ── Cars scrollable row ── */}
        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto pb-4 scroll-smooth"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {CARS.map((car, i) => (
            <CarCard key={car.id} car={car} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}