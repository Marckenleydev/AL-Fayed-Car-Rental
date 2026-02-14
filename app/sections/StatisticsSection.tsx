
"use client";

import Image from "next/image";
import { useEffect,  useState } from "react";
import { useCounter, useInView } from "../utils/homeUtil";

const stats = [
  { value: 50,   suffix: "+", label: "Luxury Cars Available" },
  { value: 1000, suffix: "+", label: "Satisfied Clients" },
  { value: 5000, suffix: "+", label: "Completed Trips" },
  { value: 5,    suffix: "+", label: "Years of Experience" },
];



function StatRow({
  stat,
  index,
  inView,
}: {
  stat: (typeof stats)[0];
  index: number;
  inView: boolean;
}) {
  const count = useCounter(stat.value, inView, 1600 + index * 200);

  return (
    <div
      className="transition-all duration-700"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateX(0)" : "translateX(30px)",
        transitionDelay: `${0.2 + index * 0.1}s`,
      }}
    >
      <div className="flex items-center justify-between py-5 border-b border-white/8 last:border-b-0">
        <span
          className="text-white font-bold"
          style={{
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
            fontSize: "clamp(22px, 2.5vw, 32px)",
            letterSpacing: "-0.01em",
          }}
        >
          +{count}
        </span>
        <span className="text-white/45 text-[12px] tracking-[0.08em] uppercase text-right">
          {stat.label}
        </span>
      </div>
    </div>
  );
}

export function StatisticsSection() {
  const { ref, inView } = useInView(0.08);

  return (
    <section
      ref={ref}
      className="bg-[#0a0a0a] py-20 lg:py-28 border-t border-white/5"
    >
      <div className="max-w-[1300px] mx-auto px-6 lg:px-16 xl:px-24">

        {/* Section label + heading */}
        <div
          className="mb-12 transition-all duration-700"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(20px)",
          }}
        >
          <div className="flex items-center gap-2 mb-5">
            <span className="w-4 h-px bg-white/40" />
            <span className="text-white/50 text-[10px] tracking-[0.3em] uppercase">
              Our Statistics
            </span>
          </div>
          <h2
            className="text-white font-bold leading-[1.1]  italic"
            style={{
             
              fontSize: "clamp(26px, 3.5vw, 46px)",
            }}
          >
            Trusted by Thousands,
            <br />
            Proven by Numbers
          </h2>
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">

          {/* LEFT — car image */}
          <div
            className="relative transition-all duration-800"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translateX(0)" : "translateX(-40px)",
              transitionDelay: "0.1s",
            }}
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
              <Image
                src="https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=900&q=80"
                alt="Luxury car statistics"
                fill
                className="object-cover object-center"
                style={{ filter: "brightness(0.75) contrast(1.1)" }}
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/50 via-transparent to-transparent" />
            </div>
          </div>

          {/* RIGHT — stats */}
          <div>
            {/* Subtext */}
            <p
              className="text-white/45 text-[13px] leading-[1.85] mb-8 transition-all duration-700"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(16px)",
                transitionDelay: "0.15s",
              }}
            >
              Our achievement in Luxury Car Rental.
              Our success is measured by our clients&apos; trust and the quality
              of our services. These numbers are a testament to our
              partnership in the industry.
            </p>

            {/* Stat rows */}
            <div>
              {stats.map((stat, i) => (
                <StatRow key={stat.label} stat={stat} index={i} inView={inView} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
