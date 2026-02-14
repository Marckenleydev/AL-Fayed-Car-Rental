"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {Navbar} from "../sections/Navbar";
import { useCounter, useInView } from "../utils/homeUtil";





const features = [
  { number: "01", title: "Diverse Fleet of Prestige Vehicles", description: "Our fleet includes a range of high-performance luxury vehicles, each maintained to the highest standards for your driving pleasure." },
  { number: "02", title: "Concierge-Level Service", description: "A dedicated team is on hand to ensure every detail of your rental experience exceeds expectations at every touchpoint." },
  { number: "03", title: "Flexible Lifestyle Plans", description: "Whether for a day, a week or longer — with convenient payment solutions tailored entirely to your needs." },
  { number: "04", title: "Total Peace of Mind", description: "Comprehensive insurance and 24/7 roadside assistance mean you can focus entirely on enjoying your drive." },
];

const stats = [
  { value: 50,   label: "Luxury Cars Available" },
  { value: 1000, label: "Satisfied Clients" },
  { value: 5000, label: "Completed Trips" },
  { value: 5,    label: "Years of Experience" },
];

const team = [
  { name: "James Harrington", role: "Founder & CEO",       image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80" },
  { name: "Sophia Laurent",   role: "Head of Operations",  image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80" },
  { name: "Marcus Reid",      role: "Fleet Director",      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80" },
  { name: "Anya Petrov",      role: "Client Relations",    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80" },
];

function anim(inView: boolean, delay = 0, axis: "y" | "x" = "y", dist = 24) {
  return {
    opacity: inView ? 1 : 0,
    transform: inView ? "translate(0,0)" : axis === "y" ? `translateY(${dist}px)` : `translateX(${dist}px)`,
    transition: `all 0.7s ${delay}s`,
  };
}

function StatRow({ stat, index, inView }: { stat: typeof stats[0]; index: number; inView: boolean }) {
  const count = useCounter(stat.value, inView, 1600 + index * 200);
  return (
    <div className="flex items-center justify-between py-5 border-b border-white/8" style={anim(inView, 0.2 + index * 0.1, "x", 30)}>
      <span className="text-white font-bold text-[28px] md:text-[32px]" style={{ fontFamily: "'Helvetica Neue', Arial, sans-serif" }}>+{count}</span>
      <span className="text-white/45 text-[12px] tracking-[0.08em] uppercase">{stat.label}</span>
    </div>
  );
}

export default function StratosAboutPage() {
  const hero    = useInView(0.05);
  const story   = useInView(0.1);
  const why     = useInView(0.1);
  const statsS  = useInView(0.1);
  const visionS = useInView(0.1);
  const teamS   = useInView(0.1);

  const ArrowBtn = ({ href, label }: { href: string; label: string }) => (
    <Link href={href} className="group inline-flex items-center gap-3 px-7 py-3 border border-white/25 rounded-sm text-white text-[11px] font-medium tracking-[0.2em] uppercase hover:bg-white hover:text-black transition-all duration-300">
      {label}
      <svg className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
      </svg>
    </Link>
  );

  return (
    <div className="bg-[#080808] min-h-screen">
      <Navbar />

      {/* ─── HERO ──────────────────────────────────── */}
      <section className="relative h-[55vh] min-h-[400px] flex items-end overflow-hidden pt-16">
        <Image src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1600&q=80" alt="hero" fill priority className="object-cover" style={{ filter: "brightness(0.3)" }} />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/40 to-transparent" />
        <div className="relative z-10 max-w-[1300px] mx-auto px-6 lg:px-16 xl:px-24 pb-16 w-full" ref={hero.ref}>
          <div className="flex items-center gap-2 mb-4" style={anim(hero.inView, 0)}>
            <span className="w-4 h-px bg-white/40" />
            <span className="text-white/50 text-[10px] tracking-[0.3em] uppercase">About Us</span>
          </div>
          <h1 className="text-white  leading-[1.05] font-semibold italic" style={{ fontSize: "clamp(28px, 5vw, 64px)",  ...anim(hero.inView, 0.1) }}>
            Elite Car Rentals with Refined<br />Service & Unmatched Class
          </h1>
        </div>
      </section>

      {/* ─── STORY ─────────────────────────────────── */}
      <section ref={story.ref} className="bg-[#0a0a0a] py-20 lg:py-28 border-t border-white/5">
        <div className="max-w-[1300px] mx-auto px-6 lg:px-16 xl:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative" style={anim(story.inView, 0.1, "x", -40)}>
              <div className="absolute -top-3 -left-3 w-16 h-16 border-t border-l border-white/20 z-10" />
              <div className="absolute -bottom-3 -right-3 w-16 h-16 border-b border-r border-white/20 z-10" />
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
                <Image src="/porshe.jpg" alt="car" fill className="object-cover" style={{ filter: "brightness(0.85)" }} />
                <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-transparent" />
              </div>
            </div>
            <div style={anim(story.inView, 0.2, "x", 40)}>
              <div className="flex items-center gap-2 mb-6"><span className="w-4 h-px bg-white/40" /><span className="text-white/50 text-[10px] tracking-[0.3em] uppercase">Our Story</span></div>
              <h2 className="text-white font-bold leading-[1.1] mb-5" style={{ fontSize: "clamp(20px, 2.8vw, 36px)", fontFamily: "'Helvetica Neue', Arial, sans-serif" }}>
                More than just transport —<br />a statement of intent
              </h2>
              <div className="w-12 h-px bg-white/30 mb-6" />
              <p className="text-white/50 text-[13px] leading-[1.9] mb-4">At Stratos Drive, we believe that every journey should be an experience worth remembering. Founded on the principles of luxury, precision, and personalised service, we curate a fleet of the world's most coveted vehicles for discerning clients who settle for nothing less than extraordinary.</p>
              <p className="text-white/50 text-[13px] leading-[1.9] mb-10">From weekend escapes to corporate engagements, each rental is tailored to your exact specifications — because the details define the difference. Our team ensures that from the moment you inquire to the moment you return your vehicle, every touchpoint reflects the highest standard of care.</p>
              <ArrowBtn href="#" label="Learn More" />
            </div>
          </div>
        </div>
      </section>

      {/* ─── WHY CHOOSE US ─────────────────────────── */}
      <section ref={why.ref} className="bg-[#0d0d0d] py-20 lg:py-28 border-t border-white/5">
        <div className="max-w-[1300px] mx-auto px-6 lg:px-16 xl:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            <div style={anim(why.inView, 0)}>
              <div className="flex items-center gap-2 mb-6"><span className="w-4 h-px bg-white/40" /><span className="text-white/50 text-[10px] tracking-[0.3em] uppercase">Why Choose Us</span></div>
              <h2 className="text-white font-bold leading-[1.1] mb-5" style={{ fontSize: "clamp(20px, 2.8vw, 36px)", fontFamily: "'Helvetica Neue', Arial, sans-serif" }}>Redefining Luxury Mobility<br />with Distinction</h2>
              <div className="w-12 h-px bg-white/30 mb-6" />
              <p className="text-white/45 text-[13px] leading-[1.85] mb-10 max-w-xs">What sets us apart is more than our vehicles — it's our unwavering commitment to excellence at every stage of your experience.</p>
              <ArrowBtn href="#" label="Book Now" />
            </div>
            <div className="flex flex-col gap-3">
              {features.map((f, i) => (
                <div key={f.number} style={anim(why.inView, 0.1 + i * 0.1, "x", 30)}>
                  <div className="flex gap-5 p-5 border border-white/8 bg-white/[0.02] rounded-sm hover:border-white/20 hover:bg-white/[0.04] transition-all duration-300 group cursor-pointer">
                    <div className="flex-shrink-0 mt-0.5">
                      <div className={`w-[26px] h-[26px] rounded-full border flex items-center justify-center ${i === 0 ? "border-white/50 bg-white/10" : "border-white/15"}`}>
                        <span className="text-white/40 text-[9px] font-medium">{f.number}</span>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-white/80 text-[13px] font-medium mb-2 group-hover:text-white transition-colors">{f.title}</h3>
                      <p className="text-white/35 text-[12px] leading-[1.8]">{f.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── STATISTICS ────────────────────────────── */}
      <section ref={statsS.ref} className="bg-[#0a0a0a] py-20 lg:py-28 border-t border-white/5">
        <div className="max-w-[1300px] mx-auto px-6 lg:px-16 xl:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative" style={anim(statsS.inView, 0.1, "x", -40)}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                <Image src="https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=900&q=80" alt="stats car" fill className="object-cover" style={{ filter: "brightness(0.75)" }} />
                <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-transparent" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-5" style={anim(statsS.inView, 0)}><span className="w-4 h-px bg-white/40" /><span className="text-white/50 text-[10px] tracking-[0.3em] uppercase">Our Statistics</span></div>
              <h2 className="text-white font-bold leading-[1.1] mb-5" style={{ fontSize: "clamp(20px, 2.8vw, 38px)", fontFamily: "'Helvetica Neue', Arial, sans-serif", ...anim(statsS.inView, 0.05) }}>
                Trusted by Thousands,<br />Proven by Numbers
              </h2>
              <p className="text-white/40 text-[13px] leading-[1.85] mb-8" style={anim(statsS.inView, 0.1)}>Our success is measured by our clients' trust and the quality of our services. These numbers are a testament to our partnership in the industry.</p>
              {stats.map((s, i) => <StatRow key={s.label} stat={s} index={i} inView={statsS.inView} />)}
            </div>
          </div>
        </div>
      </section>

      {/* ─── VISION & MISSION ──────────────────────── */}
      <section ref={visionS.ref} className="relative py-24 overflow-hidden border-t border-white/5" style={{ backgroundColor: "#080808" }}>
        <div className="absolute inset-0 z-0">
          <Image src="https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1600&q=80" alt="bg" fill className="object-cover opacity-[0.06]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#080808_80%)]" />
        </div>
        <div className="relative z-10 max-w-[1300px] mx-auto px-6 lg:px-16 xl:px-24">
          <div className="text-center mb-14" style={anim(visionS.inView, 0)}>
            <h2 className="text-white font-bold mb-5" style={{ fontSize: "clamp(26px, 4vw, 50px)", fontFamily: "'Helvetica Neue', Arial, sans-serif" }}>Our Vision & Mission</h2>
            <p className="text-white/40 text-[13px] leading-[1.85] max-w-lg mx-auto">United by an unwavering commitment to quality, comfort, and innovation to enable customer satisfaction and unmatched results.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-[900px] mx-auto">
            {[
              { title: "Our Vision", text: "To empower individuals and businesses to realise their dreams of the perfect vehicle — with the tools and resources necessary to navigate this process with supreme confidence and transparency." },
              { title: "Our Mission", text: "To uphold industry-leading service benchmarks in luxury automotive rental, crafting deeply personalised experiences — ensuring every client finds their perfect match right to the comfort of their doorstep." },
            ].map((card, i) => (
              <div key={card.title} style={anim(visionS.inView, 0.1 + i * 0.1)}>
                <div className="rounded-xl border border-white/8 bg-[#111111]/90 p-8 text-center h-full">
                  <h3 className="text-white font-semibold mb-5 text-[17px]">{card.title}</h3>
                  <p className="text-white/40 text-[12.5px] leading-[1.9]">{card.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TEAM ──────────────────────────────────── */}
      <section ref={teamS.ref} className="bg-[#0a0a0a] py-20 lg:py-28 border-t border-white/5">
        <div className="max-w-[1300px] mx-auto px-6 lg:px-16 xl:px-24">
          <div className="text-center mb-14" style={anim(teamS.inView, 0)}>
            <div className="flex items-center justify-center gap-2 mb-4"><span className="w-4 h-px bg-white/40" /><span className="text-white/50 text-[10px] tracking-[0.3em] uppercase">Our Team</span><span className="w-4 h-px bg-white/40" /></div>
            <h2 className="text-white font-bold" style={{ fontSize: "clamp(22px, 3.5vw, 44px)", fontFamily: "'Helvetica Neue', Arial, sans-serif" }}>The People Behind the Experience</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((m, i) => (
              <div key={m.name} className="group" style={anim(teamS.inView, i * 0.1)}>
                <div className="relative aspect-[3/4] overflow-hidden rounded-xl mb-4">
                  <Image src={m.image} alt={m.name} fill className="object-cover object-top transition-transform duration-700 group-hover:scale-105" style={{ filter: "brightness(0.8) grayscale(0.3)" }} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </div>
                <h3 className="text-white text-[14px] font-semibold">{m.name}</h3>
                <p className="text-white/40 text-[12px] mt-1">{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ───────────────────────────────────── */}
      <section className="bg-[#0d0d0d] py-20 border-t border-white/5 text-center">
        <div className="max-w-[700px] mx-auto px-6">
          <h2 className="text-white font-bold mb-5" style={{ fontSize: "clamp(22px, 3.5vw, 42px)", fontFamily: "'Helvetica Neue', Arial, sans-serif" }}>Ready to Experience the Difference?</h2>
          <p className="text-white/45 text-[13px] leading-[1.85] mb-8">Browse our elite fleet and book your next luxury rental today.</p>
          <Link href="/vehicles" className="group inline-flex items-center gap-3 px-10 py-4 bg-white text-black text-[11px] font-semibold tracking-[0.2em] uppercase rounded-sm hover:bg-white/88 transition-all duration-300">
            Explore Our Fleet
            <svg className="w-3 h-3 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>
    </div>
  );
}