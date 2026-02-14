"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

// ─── TYPES ───────────────────────────────────────────────
type CarSlide = {
  brand: string;
  model: string;
  year: string;
  image: string;
};

// ─── DATA ────────────────────────────────────────────────
const slides: CarSlide[] = [
  {
    brand: "PORSCHE",
    model: "911 Carrera",
    year: "2024",
    image: "/porshe.jpg",
  },
  {
    brand: "BMW",
    model: "M3 Competition",
    year: "2024",
    image: "/bmw.jpeg", // replace with actual image
  },
  {
    brand: "FERRARI",
    model: "SF90 Stradale",
    year: "2024",
    image: "/ferari4k.jpg", // replace with actual image
  },
  {
    brand: "ARRIVAL",
    model: "Bugatti Chiron",
    year: "2024",
    image: "/bugatti4k.jpg", // replace with actual image
  },
  {
    brand: "LAMBCO",
    model: "Huracán EVO",
    year: "2024",
    image: "/lambo4k.jpg", // replace with actual image
  },
];

const brandStrip = ["PORSCHE", "BMW", "FERRARI", "ARRIVAL", "LAMBORGHINI"];



// ─── HERO SECTION ────────────────────────────────────────
export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [visible, setVisible] = useState(true);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  
const goTo = (index: number) => {
    if (animating || index === current) return;
    if (intervalRef.current) clearInterval(intervalRef.current);
    setAnimating(true);
    setVisible(false);
    setTimeout(() => {
      setCurrent(index);
      setVisible(true);
      setTimeout(() => setAnimating(false), 600);
    }, 350);
  };
  // Auto-advance
  useEffect(() => {
    intervalRef.current = setInterval(() => goTo((current + 1) % slides.length), 5000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [current]);

  // Entrance animation
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(t);
  }, []);

  

  const slide = slides[current];

  return (
    <div className="relative w-full h-screen min-h-[680px] max-h-[900px] overflow-hidden bg-black">
     

      {/* ── BG IMAGE ─────────────────────────── */}
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{ opacity: visible ? 1 : 0 }}
      >
        <Image
          src={slide.image || "/porshe.jpg"}
          alt={slide.brand}
          fill
          priority
          className="object-cover object-center"
          style={{ filter: "brightness(0.75)" }}
        />
        {/* Gradient overlays - top fade + bottom fade */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-transparent" />
      </div>

      {/* ── CONTENT ──────────────────────────── */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6 pb-32">

        {/* Subtitle */}
        <p
          className="text-white/60 text-[11px] md:text-[12px] tracking-[0.3em] uppercase mb-5 transition-all duration-700"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(12px)",
            transitionDelay: "0.1s",
          }}
        >
          Experience elegance, prestige, and elite automotive luxury fleet
        </p>

        {/* Main Heading */}
        <h1
          className="text-white font-bold leading-[1.05]  italic tracking-tight mb-6 transition-all duration-700"
          style={{
          
            fontSize: "clamp(36px, 6vw, 72px)",
            opacity: visible && mounted ? 1 : 0,
            transform: visible && mounted ? "translateY(0)" : "translateY(20px)",
            transitionDelay: "0.15s",
          }}
        >
          Elite Automotive<br />
          Experiences, Redefined
        </h1>

        {/* CTA Button */}
        <div
          className="transition-all duration-700"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(16px)",
            transitionDelay: "0.3s",
          }}
        >
          <Link
            href="#"
            className="group inline-flex items-center gap-2 px-8 py-3.5 border border-white/40 rounded-full text-white text-[12px] font-medium tracking-[0.15em] uppercase hover:bg-white hover:text-black transition-all duration-300"
          >
            <span>Explore Fleet</span>
            <svg className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>

      {/* ── SLIDER DOTS ──────────────────────── */}
      <div className="absolute bottom-[88px] left-1/2 -translate-x-1/2 z-10 flex items-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className="relative flex items-center justify-center"
            aria-label={`Go to slide ${i + 1}`}
          >
            <span
              className={`block rounded-full transition-all duration-400 ${
                i === current
                  ? "w-8 h-1.5 bg-white"
                  : "w-1.5 h-1.5 bg-white/35 hover:bg-white/60"
              }`}
            />
          </button>
        ))}
      </div>

      {/* ── NAV ARROWS ───────────────────────── */}
      <button
        onClick={() => goTo((current - 1 + slides.length) % slides.length)}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/60 transition-all duration-200 bg-black/20 backdrop-blur-sm"
        aria-label="Previous"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        onClick={() => goTo((current + 1) % slides.length)}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/60 transition-all duration-200 bg-black/20 backdrop-blur-sm"
        aria-label="Next"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* ── BRAND STRIP ──────────────────────── */}
      <div className="absolute bottom-0 left-0 right-0 z-10 border-t border-white/10 bg-black/40 backdrop-blur-sm">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-center md:justify-between gap-4 md:gap-0 py-4 overflow-x-auto">
            {brandStrip.map((brand, i) => (
              <button
                key={brand}
                onClick={() => goTo(i)}
                className={`flex-shrink-0 text-[11px] md:text-[12px] font-semibold tracking-[0.25em] uppercase transition-all duration-300 px-3 py-1 ${
                  i === current
                    ? "text-white border-b border-white pb-0.5"
                    : "text-white/35 hover:text-white/70"
                }`}
              >
                {brand}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}