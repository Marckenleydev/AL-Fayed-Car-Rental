"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

// ─── INTERSECTION OBSERVER HOOK ──────────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

// ─── WHY CHOOSE US DATA ──────────────────────────────────
const features = [
  {
    number: "01",
    title: "Diverse Fleet of Prestige Vehicles",
    description:
      "Choose from an extensive selection of premium and exotic vehicles, from sleek sports cars to sophisticated sedans and commanding SUVs.",
  },
  {
    number: "02",
    title: "Concierge-Level Service",
    description:
      "Our dedicated team is available around the clock to ensure every detail of your rental experience exceeds expectations.",
  },
  {
    number: "03",
    title: "Flexible Lifestyle Plans",
    description:
      "Whether you need a car for a day, a week, or an extended period, our customizable rental packages fit your schedule and lifestyle.",
  },
  {
    number: "04",
    title: "Total Peace of Mind",
    description:
      "Comprehensive insurance coverage and 24/7 roadside assistance mean you can focus entirely on enjoying your drive.",
  },
];

export function WhyChooseUs() {
  const { ref, inView } = useInView(0.1);
  const [activeFeature, setActiveFeature] = useState(0);

  return (
    <section
      ref={ref}
      className="bg-[#0d0d0d] py-20 lg:py-28 px-6 lg:px-16 xl:px-24 border-t border-white/5"
    >
      <div className="max-w-[1300px] mx-auto">
        {/* Top row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* LEFT — Heading */}
          <div
            className="transition-all duration-700"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translateY(0)" : "translateY(24px)",
            }}
          >
            {/* Section label */}
            <div className="flex items-center gap-2 mb-8">
              <span className="w-4 h-px bg-white/40" />
              <span className="text-white/50 text-[10px] tracking-[0.3em] uppercase">
                Why Choose Us
              </span>
            </div>

            <h2
              className="text-white font-bold leading-[1.1] mb-6 italic"
              style={{
              
                fontSize: "clamp(22px, 2.8vw, 38px)",
              }}
            >
              Redefining Luxury Mobility
              <br />
              with Distinction
            </h2>

            <div className="w-12 h-px bg-white/30 mb-6" />

            <p className="text-white/50 text-[13px] leading-[1.85] mb-10 max-w-xs">
              What sets us apart is more than our vehicles — it&apos;s our unwavering commitment
              to excellence at every stage of your experience.
            </p>

            {/* CTA */}
            <Link
              href="#"
              className="group inline-flex items-center gap-3 px-7 py-3 border border-white/25 rounded-sm text-white text-[11px] font-medium tracking-[0.2em] uppercase hover:bg-white hover:text-black transition-all duration-300"
            >
              Book Now
              <svg
                className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-200"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>

          {/* RIGHT — Feature cards */}
          <div className="flex flex-col gap-3">
            {features.map((feature, i) => (
              <div
                key={feature.number}
                onClick={() => setActiveFeature(i === activeFeature ? -1 : i)}
                className="transition-all duration-700 cursor-pointer"
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? "translateX(0)" : "translateX(30px)",
                  transitionDelay: `${0.1 + i * 0.1}s`,
                }}
              >
                <div
                  className={`group border rounded-sm p-5 transition-all duration-300 ${
                    activeFeature === i
                      ? "border-white/30 bg-white/5"
                      : "border-white/8 bg-white/[0.02] hover:border-white/15 hover:bg-white/[0.04]"
                  }`}
                >
                  {/* Header row */}
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      {/* Number dot */}
                      <div
                        className={`w-7 h-7 rounded-full border flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                          activeFeature === i
                            ? "border-white/50 bg-white/10"
                            : "border-white/15 bg-transparent"
                        }`}
                      >
                        <span className="text-white/50 text-[9px] font-medium tracking-wider">
                          {feature.number}
                        </span>
                      </div>

                      {/* Title */}
                      <h3
                        className={`text-[13px] font-medium leading-tight transition-colors duration-200 ${
                          activeFeature === i ? "text-white" : "text-white/70"
                        }`}
                        style={{ fontFamily: "'Helvetica Neue', Arial, sans-serif" }}
                      >
                        {feature.title}
                      </h3>
                    </div>

                    {/* Chevron */}
                    <svg
                      className={`w-4 h-4 flex-shrink-0 text-white/30 transition-transform duration-300 ${
                        activeFeature === i ? "rotate-180 text-white/60" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.5}
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>

                  {/* Expandable description */}
                  <div
                    className="overflow-hidden transition-all duration-400"
                    style={{
                      maxHeight: activeFeature === i ? "120px" : "0px",
                      opacity: activeFeature === i ? 1 : 0,
                    }}
                  >
                    <p className="text-white/45 text-[12px] leading-[1.8] mt-4 pl-11">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}