"use client";

import { useRef, useEffect, useState } from "react";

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

// ─── STEP ICONS ──────────────────────────────────────────
const IconCar = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.3} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 13l1.5-4.5A2 2 0 016.4 7h11.2a2 2 0 011.9 1.5L21 13" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M1 13h22v5a1 1 0 01-1 1H2a1 1 0 01-1-1v-5z" />
    <circle cx="6" cy="18" r="1.5" fill="currentColor" stroke="none" />
    <circle cx="18" cy="18" r="1.5" fill="currentColor" stroke="none" />
  </svg>
);

const IconCalendar = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.3} viewBox="0 0 24 24">
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <path strokeLinecap="round" d="M3 9h18M8 2v4M16 2v4" />
    <path strokeLinecap="round" d="M7 13h2M11 13h2M15 13h2M7 17h2M11 17h2" />
  </svg>
);

const IconTruck = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.3} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M1 3h15v13H1zM16 8h4l3 3v5h-7V8z" />
    <circle cx="5.5" cy="18.5" r="1.5" fill="currentColor" stroke="none" />
    <circle cx="18.5" cy="18.5" r="1.5" fill="currentColor" stroke="none" />
  </svg>
);

const IconStar = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.3} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

// ─── STEPS DATA ──────────────────────────────────────────
const steps = [
  {
    number: "01",
    icon: <IconCar />,
    title: "Select Your\nDream Car",
    description:
      "Browse our premium selection and choose a vehicle that fits your style and needs.",
  },
  {
    number: "02",
    icon: <IconCalendar />,
    title: "Book Instantly\nOnline",
    description:
      "Complete your reservation through our seamless, secure and easy payment system.",
  },
  {
    number: "03",
    icon: <IconTruck />,
    title: "Pick Up or Get\nDelivery",
    description:
      "Enjoy the convenience of collection or delivery to the location of your choosing — from our branches.",
  },
  {
    number: "04",
    icon: <IconStar />,
    title: "Enjoy Every\nMile",
    description:
      "Experience effortless luxury and exhilarating performance on the road.",
  },
];

// ─── STEP CARD ───────────────────────────────────────────
function StepCard({
  step,
  index,
  inView,
  isFirst,
}: {
  step: (typeof steps)[0];
  index: number;
  inView: boolean;
  isFirst: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="relative flex-1 min-w-0 transition-all duration-700"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(32px)",
        transitionDelay: `${0.1 + index * 0.1}s`,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Vertical connector line between cards */}
      {index < steps.length - 1 && (
        <div className="absolute top-0 right-0 w-px h-full bg-white/8 hidden lg:block z-10" />
      )}

      <div
        className={`h-full p-7 xl:p-9 flex flex-col transition-all duration-400 ${
          isFirst
            ? hovered
              ? "bg-[#1c1c1c]"
              : "bg-[#161616]"
            : hovered
            ? "bg-[#141414]"
            : "bg-transparent"
        }`}
      >
        {/* Step number + icon row */}
        <div className="flex items-start justify-between mb-8">
          {/* Number */}
          <span
            className="text-white/12 font-bold leading-none select-none"
            style={{
              fontSize: "clamp(48px, 5vw, 72px)",
              fontFamily: "'Helvetica Neue', Arial, sans-serif",
              letterSpacing: "-0.02em",
            }}
          >
            {step.number}
          </span>

          {/* Icon */}
          <div
            className={`text-white/30 transition-all duration-300 mt-1 ${
              hovered ? "text-white/60 scale-110" : ""
            }`}
            style={{ transform: hovered ? "scale(1.1)" : "scale(1)" }}
          >
            {step.icon}
          </div>
        </div>

        {/* Title */}
        <h3
          className={`font-semibold leading-[1.2] mb-6 whitespace-pre-line transition-colors duration-300 ${
            hovered ? "text-white" : "text-white/90"
          }`}
          style={{
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
            fontSize: "clamp(16px, 1.6vw, 20px)",
          }}
        >
          {step.title}
        </h3>

        {/* Description - sits at bottom */}
        <p
          className={`text-[12.5px] leading-[1.85] mt-auto transition-colors duration-300 ${
            hovered ? "text-white/55" : "text-white/35"
          }`}
        >
          {step.description}
        </p>

        {/* Bottom accent line on hover */}
        <div
          className="mt-6 h-px bg-white/20 transition-all duration-500"
          style={{
            transform: hovered ? "scaleX(1)" : "scaleX(0)",
            transformOrigin: "left",
          }}
        />
      </div>
    </div>
  );
}

// ─── MAIN SECTION ────────────────────────────────────────
export default function HowItWorksSection() {
  const { ref, inView } = useInView(0.08);

  return (
    <section
      ref={ref}
      className="bg-[#0a0a0a] py-20 lg:py-28 border-t border-white/5"
    >
      <div className="max-w-[1300px] mx-auto px-6 lg:px-16 xl:px-24">

        {/* ── Header ─────────────────────────────── */}
        <div
          className="mb-14 transition-all duration-700"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(24px)",
          }}
        >
          {/* Section label */}
          <div className="flex items-center gap-2 mb-6">
            <span className="w-4 h-px bg-white/40" />
            <span className="text-white/50 text-[10px] tracking-[0.3em] uppercase">
              How It Works
            </span>
          </div>

          {/* Heading */}
          <h2
            className="text-white font-bold leading-[1.08] mb-5  italic"
            style={{
             
              fontSize: "clamp(28px, 4vw, 52px)",
            }}
          >
            Luxury Rentals Made
            <br />
            Effortless
          </h2>

          {/* Subtext */}
          <p className="text-white/45 text-[13px] leading-[1.85] max-w-sm">
            From high-performance sport cars to refined executive saloons,
            our fleet fits every journey and lifestyle.
          </p>
        </div>

        {/* ── Horizontal top connector line ──────── */}
        <div
          className="hidden lg:block w-full h-px bg-white/8 mb-0 transition-all duration-1000"
          style={{
            opacity: inView ? 1 : 0,
            transitionDelay: "0.2s",
          }}
        />

        {/* ── Cards Grid ─────────────────────────── */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-white/8 border-t-0"
        >
          {steps.map((step, i) => (
            <StepCard
              key={step.number}
              step={step}
              index={i}
              inView={inView}
              isFirst={i === 0}
            />
          ))}
        </div>

        {/* ── Bottom connector line ───────────────── */}
        <div
          className="hidden lg:block w-full h-px bg-white/8 transition-all duration-1000"
          style={{
            opacity: inView ? 1 : 0,
            transitionDelay: "0.5s",
          }}
        />
      </div>
    </section>
  );
}