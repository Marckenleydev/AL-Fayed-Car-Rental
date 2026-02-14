"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Car } from "../types";


// ─── ICONS ───────────────────────────────────────────────
const SpeedIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.4} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 2a10 10 0 100 20A10 10 0 0012 2zm0 0v4m0 0l3 6m-3-6l-3 6" />
    <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
  </svg>
);

const TransmissionIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.4} viewBox="0 0 24 24">
    <rect x="3" y="3" width="4" height="4" rx="0.5" />
    <rect x="10" y="3" width="4" height="4" rx="0.5" />
    <rect x="17" y="3" width="4" height="4" rx="0.5" />
    <rect x="10" y="17" width="4" height="4" rx="0.5" />
    <path strokeLinecap="round" d="M5 7v4a2 2 0 002 2h5m5-6v4a2 2 0 01-2 2h-3m0 0v4" />
  </svg>
);

const FuelIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.4} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 22V6a2 2 0 012-2h8a2 2 0 012 2v4l2-2 2 2v8a2 2 0 01-2 2H6a2 2 0 01-2-2z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 11h4" />
  </svg>
);

const SeatsIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.4} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 10V6a2 2 0 012-2h3a2 2 0 012 2v4l2 6H5l-2-6h2z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 16v3m8 0v-3" />
  </svg>
);

export function CarCard({
  car,
  index,
  inView,
}: {
  car: Car;
  index: number;
  inView: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      
      className="flex-shrink-0 w-[340px] sm:w-[380px] transition-all duration-700"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(40px)",
        transitionDelay: `${index * 0.12}s`,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className={`border rounded-xl overflow-hidden flex flex-col transition-all duration-400 ${
          hovered
            ? "border-white/25 bg-[#161616] shadow-2xl shadow-black/60"
            : "border-white/8 bg-[#111111]"
        }`}
      >
        {/* ── Image ── */}
        <div className="relative h-[200px] overflow-hidden">
          {/* Tag badge */}
          {car.tag && (
            <div className="absolute top-3 left-3 z-10 px-2.5 py-1 bg-black/70 backdrop-blur-sm border border-white/15 rounded-full text-white/80 text-[10px] tracking-[0.15em] uppercase">
              {car.tag}
            </div>
          )}

          <Image
            src={car.image}
            alt={car.name}
            fill
            className={`object-cover transition-transform duration-700 ${
              hovered ? "scale-110" : "scale-100"
            }`}
            style={{ filter: "brightness(0.82) contrast(1.05)" }}
          />
          {/* Bottom gradient fade */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent opacity-80" />
        </div>

        {/* ── Car name ── */}
        <div className="px-5 pt-4 pb-3">
          <h3
            className="text-white font-semibold text-[15px] tracking-wide"
            style={{ fontFamily: "'Helvetica Neue', Arial, sans-serif" }}
          >
            {car.name}{" "}
            <span className="text-white/40 font-normal text-[13px]">
              - {car.year}
            </span>
          </h3>
        </div>

        {/* ── Thin divider ── */}
        <div className="mx-5 h-px bg-white/8" />

        {/* ── Specs row ── */}
        <div className="grid grid-cols-4 px-5 py-3 gap-2">
          {[
            { icon: <SpeedIcon />, label: car.specs.speed },
            { icon: <TransmissionIcon />, label: car.specs.transmission },
            { icon: <FuelIcon />, label: car.specs.fuel },
            { icon: <SeatsIcon />, label: car.specs.seats },
          ].map((spec, i) => (
            <div key={i} className="flex flex-col items-center gap-1.5">
              <div className="text-white/35">{spec.icon}</div>
              <span className="text-white/45 text-[9px] tracking-wide text-center leading-tight">
                {spec.label}
              </span>
            </div>
          ))}
        </div>

        {/* ── Thin divider ── */}
        <div className="mx-5 h-px bg-white/8" />

        {/* ── CTA button ── */}
        <div className="px-5 py-4">
          <Link
            href={`/fleet/${car.id}`}
            className={`w-full flex items-center justify-center gap-2 py-3 rounded-sm text-[11px] font-medium tracking-[0.2em] uppercase transition-all duration-300 ${
              index === 0
                ? "bg-white text-black hover:bg-white/90"
                : "bg-transparent border border-white/15 text-white/70 hover:border-white/35 hover:text-white"
            }`}
          >
            {index === 0 ? "Select Vehicle" : "View Details"}
            <svg
              className="w-3 h-3"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}