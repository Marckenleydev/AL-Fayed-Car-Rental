"use client";


import Image from "next/image";
import { useEffect, useRef, useState } from "react";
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
export function VisionMissionSection() {
    
  const { ref, inView } = useInView(0.08);

  return (
    <section
      ref={ref}
      className="relative py-24 lg:py-32 overflow-hidden border-t border-white/5"
      style={{ backgroundColor: "#080808" }}
    >
      {/* ── Background car image (very dark, bottom-left) ── */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/porshe.jpg"
          alt="Background car"
          fill
          className="object-cover object-center opacity-[0.07]"
          style={{ filter: "brightness(0.4) contrast(1.2)" }}
        />
        {/* Radial gradient to darken edges */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#080808_80%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/60 via-transparent to-[#080808]/80" />
      </div>

      <div className="relative z-10 max-w-[1300px] mx-auto px-6 lg:px-16 xl:px-24">

        {/* ── Centered heading + subtext ── */}
        <div
          className="text-center mb-14 transition-all duration-700"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(24px)",
          }}
        >
          <h2
            className="text-white font-bold mb-5 italic"
            style={{
             
              fontSize: "clamp(28px, 4vw, 52px)",
              letterSpacing: "0.02em",
            }}
          >
            Our Vision & Mission
          </h2>
          <p className="text-white/40 text-[13px] leading-[1.85] max-w-lg mx-auto">
            At Apex Auto, we are united by an unwavering commitment to maintaining
            quality, comfort, and innovation to enable customer satisfaction and
            unmatched results in the industry.
          </p>
        </div>

        {/* ── Two cards side by side ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-[900px] mx-auto">
          {/* Our Vision */}
          <div
            className="transition-all duration-700"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translateY(0)" : "translateY(32px)",
              transitionDelay: "0.15s",
            }}
          >
            <div className="rounded-xl border border-white/8 bg-[#111111]/90 backdrop-blur-sm p-8 text-center h-full">
              <h3
                className="text-white font-semibold mb-5 text-[17px] tracking-wide"
               
              >
                Our Vision
              </h3>
              <p className="text-white/45 text-[12.5px] leading-[1.9]">
                Our vision is to empower individuals and businesses alike to realise their dreams of the
                perfect vehicle in their journey — with the tools and resources necessary to navigate
                this process with supreme confidence and impeccable transparency.
              </p>
            </div>
          </div>

          {/* Our Mission */}
          <div
            className="transition-all duration-700"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translateY(0)" : "translateY(32px)",
              transitionDelay: "0.25s",
            }}
          >
            <div className="rounded-xl border border-white/8 bg-[#111111]/90 backdrop-blur-sm p-8 text-center h-full">
              <h3
                className="text-white font-semibold mb-5 text-[17px] tracking-wide"
                
              >
                Our Mission
              </h3>
              <p className="text-white/45 text-[12.5px] leading-[1.9]">
                To uphold and set industry-leading service benchmarks in luxury automotive rental,
                crafting deeply personalised luxury experiences — ensuring that every client finds their
                perfect match, right to the comfort of their own doorstep, supported by us.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}