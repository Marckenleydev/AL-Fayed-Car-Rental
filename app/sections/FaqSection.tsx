"use client";
import { useState } from "react";
import { useInView } from "../utils/homeUtil";

const faqs = [
  {
    question: "Can I get the car delivered to a different location?",
    answer:
      "Yes, we can definitely do it. Contact us via the FAQ. We offer flexible delivery options to most locations within our service area. Simply specify your preferred delivery address during the booking process and our team will arrange everything seamlessly.",
  },
  {
    question: "How can I book a car?",
    answer:
      "Booking is simple and instant. Browse our fleet, select your preferred vehicle, choose your rental dates, and complete the reservation through our secure online platform. You'll receive a confirmation email within minutes.",
  },
  {
    question: "What is the minimum rental period?",
    answer:
      "Our minimum rental period is 24 hours. However, we offer flexible plans ranging from single-day rentals to extended weekly and monthly arrangements — all at competitive rates tailored to your needs.",
  },
  {
    question: "Does the price include insurance?",
    answer:
      "Yes, all our rental prices include comprehensive insurance coverage. This covers collision damage waiver (CDW), theft protection, and third-party liability. Full details are provided at the time of booking.",
  },
  {
    question: "What documents do I need to rent a car?",
    answer:
      "You will need a valid driver's licence (held for a minimum of 2 years), a valid passport or national ID, and a credit card in the primary driver's name for the security deposit. International driving permits may be required for non-UAE licences.",
  },
];

function FaqItem({
  faq,
  index,
  inView,
}: {
  faq: (typeof faqs)[0];
  index: number;
  inView: boolean;
}) {
  const [open, setOpen] = useState(index === 0);

  return (
    <div
      className="transition-all duration-700"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateX(0)" : "translateX(30px)",
        transitionDelay: `${0.1 + index * 0.08}s`,
      }}
    >
      {/* Question row */}
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-6 py-5 text-left group"
      >
        <span
          className={`text-[14px] font-medium leading-snug transition-colors duration-200 tracking-wider ${
            open ? "text-white" : "text-white/65 group-hover:text-white/90"
          }`}
         
        >
          {faq.question}
        </span>

        {/* Chevron */}
        <span
          className={`flex-shrink-0 w-5 h-5 flex items-center justify-center transition-all duration-300 ${
            open ? "text-white rotate-180" : "text-white/35 group-hover:text-white/60"
          }`}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </button>

      {/* Answer */}
      <div
        className="overflow-hidden transition-all duration-400"
        style={{
          maxHeight: open ? "200px" : "0px",
          opacity: open ? 1 : 0,
        }}
      >
        <p className="text-white/40 text-[12.5px] leading-[1.9] pb-5 pr-8">
          {faq.answer}
        </p>
      </div>

      {/* Divider */}
      <div className="w-full h-px bg-white/8" />
    </div>
  );
}

export function FaqSection() {
  const { ref, inView } = useInView(0.08);

  return (
    <section
      ref={ref}
      className="bg-[#0a0a0a] py-20 lg:py-28 border-t border-white/5"
    >
      <div className="max-w-[1300px] mx-auto px-6 lg:px-16 xl:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-16 lg:gap-24">

          {/* LEFT — label + heading + subtext */}
          <div
            className="transition-all duration-700"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translateY(0)" : "translateY(24px)",
            }}
          >
            {/* Section label */}
            <div className="flex items-center gap-2 mb-6">
              <span className="w-4 h-px bg-white/40" />
              <span className="text-white/50 text-[10px] tracking-[0.3em] uppercase">
                FAQ
              </span>
            </div>

            <h2
              className="text-white font-bold leading-[1.1] mb-6  italic"
              style={{
               
                fontSize: "clamp(26px, 3vw, 42px)",
              }}
            >
              Got questions?{" "}
              <span className="block">We&apos;ve</span>
              got answers!
            </h2>

            <p className="text-white/40 text-[12.5px] leading-[1.9] max-w-[280px]">
              Here are some of the most common questions about our car rental
              service — answered with a dedication to honesty and genuine transparency.
            </p>
          </div>

          {/* RIGHT — FAQ list */}
          <div>
            {/* Top divider */}
            <div
              className="w-full h-px bg-white/8 mb-0 transition-all duration-700"
              style={{ opacity: inView ? 1 : 0, transitionDelay: "0.1s" }}
            />

            {faqs.map((faq, i) => (
              <FaqItem key={faq.question} faq={faq} index={i} inView={inView} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}