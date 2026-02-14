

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

// ─── ABOUT US SECTION ────────────────────────────────────
export function AboutUs() {
  const { ref, inView } = useInView(0.1);

  return (
    <section
      ref={ref}
      className="bg-[#0a0a0a] py-20 lg:py-28 px-6 lg:px-16 xl:px-24"
    >
      <div className="max-w-[1300px] mx-auto">
        {/* Section label */}
        <div
          className="flex items-center gap-2 mb-8 transition-all duration-700"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(20px)",
          }}
        >
          <span className="w-4 h-px bg-white/40" />
          <span className="text-white/50 text-[10px] tracking-[0.3em] uppercase">
            About Us
          </span>
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* LEFT — Image */}
          <div
            className="relative transition-all duration-800"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translateX(0)" : "translateX(-40px)",
              transitionDelay: "0.1s",
            }}
          >
            {/* Decorative corner border */}
            <div className="absolute -top-3 -left-3 w-16 h-16 border-t border-l border-white/20 z-10" />
            <div className="absolute -bottom-3 -right-3 w-16 h-16 border-b border-r border-white/20 z-10" />

            <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
              <Image
                src="/porshe.jpg"
                alt="Elite car rental"
                fill
                className="object-cover object-center"
                style={{ filter: "brightness(0.85) contrast(1.05)" }}
              />
              {/* Subtle vignette */}
              <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-transparent" />
            </div>
          </div>

          {/* RIGHT — Text */}
          <div
            className="flex flex-col justify-center transition-all duration-800"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translateX(0)" : "translateX(40px)",
              transitionDelay: "0.2s",
            }}
          >
            {/* Heading */}
            <h2
              className="text-white font-bold leading-[1.1] mb-6  italic"
              style={{
               
                fontSize: "clamp(24px, 3vw, 40px)",
              }}
            >
              Elite Car Rentals with Refined
              <br />
              Service & Unmatched Class
            </h2>

            {/* Divider */}
            <div className="w-12 h-px bg-white/30 mb-6" />

            {/* Body text */}
            <p className="text-white/55 text-[13px] leading-[1.85] mb-4">
              At Stratos Drive, we believe that every journey should be an experience worth
              remembering. Founded on the principles of luxury, precision, and personalised
              service, we curate a fleet of the world&apos;s most coveted vehicles for discerning
              clients who settle for nothing less than extraordinary.
            </p>
            <p className="text-white/55 text-[13px] leading-[1.85] mb-10">
              From weekend escapes to corporate engagements, each rental is tailored to your
              exact specifications — because the details define the difference. Our team of
              dedicated professionals ensures that from the moment you inquire to the moment
              you return your vehicle, every touchpoint reflects the highest standard of care.
            </p>

            {/* CTA */}
            <div>
              <Link
                href="#"
                className="group inline-flex items-center gap-3 px-7 py-3 border border-white/25 rounded-sm text-white text-[11px] font-medium tracking-[0.2em] uppercase hover:bg-white hover:text-black transition-all duration-300"
              >
                About Us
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
          </div>
        </div>
      </div>
    </section>
  );
}