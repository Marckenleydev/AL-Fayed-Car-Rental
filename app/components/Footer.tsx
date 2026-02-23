"use client";

import { useState } from "react";
import Link from "next/link";

// ─── SOCIAL ICONS ─────────────────────────────────────────
const FacebookIcon = () => (
  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
  </svg>
);

const TwitterIcon = () => (
  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

// ─── DATA ─────────────────────────────────────────────────
const quickLinks = [
  { label: "Home",        href: "#" },
  { label: "About Us",   href: "#" },
  { label: "Our Fleet",  href: "#" },
  { label: "How It Works", href: "#" },
  { label: "Blog",       href: "#" },
  { label: "Contact",    href: "#" },
];

const contactInfo = {
  address: "123 Prestige Plaza,\nDubai, Abu Dhabi",
  phone: "+1 (555) 320-4567",
  email: "info@stratosdrive.com",
};

const socials = [
  { icon: <FacebookIcon />, href: "#", label: "Facebook" },
  { icon: <TwitterIcon />,  href: "#", label: "Twitter" },
  { icon: <LinkedInIcon />, href: "#", label: "LinkedIn" },
];

// ─── FOOTER ──────────────────────────────────────────────
export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!email.trim()) return;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setEmail("");
  };

  return (
    <footer className="bg-[#070707] border-t border-white/5">

      {/* ── MAIN FOOTER BODY ──────────────────────────── */}
      <div className="max-w-[1300px] mx-auto px-6 lg:px-16 xl:px-24 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.5fr] gap-12 lg:gap-8">

          {/* COL 1 — Brand + Description + Socials */}
          <div>
            {/* Logo */}
            <Link
              href="#"
              className="inline-block text-white font-bold text-[18px] tracking-[0.06em] mb-5 italic"
              style={{ fontFamily: "'Helvetica Neue', Arial, sans-serif" }}
            >
              Imperial Car Rental
            </Link>

            {/* Description */}
            <p className="text-white/38 text-[12.5px] leading-[1.85] mb-8 max-w-[220px]">
              Imperial Car Rental — Your trusted partner for an extraordinary vehicles, making
              your journey comfortable and memorable.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-3">
              {socials.map((s) => (
                <Link
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-white/40 hover:border-white/40 hover:text-white transition-all duration-200"
                >
                  {s.icon}
                </Link>
              ))}
            </div>
          </div>

          {/* COL 2 — Quick Links */}
          <div>
            <h4
              className="text-white/60 text-[10.5px] font-semibold tracking-[0.22em] uppercase mb-6"
              style={{ fontFamily: "'Helvetica Neue', Arial, sans-serif" }}
            >
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/38 text-[12.5px] hover:text-white/75 transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COL 3 — Contact */}
          <div>
            <h4
              className="text-white/60 text-[10.5px] font-semibold tracking-[0.22em] uppercase mb-6"
              style={{ fontFamily: "'Helvetica Neue', Arial, sans-serif" }}
            >
              Contact
            </h4>

            {/* Address */}
            <p className="text-white/38 text-[12.5px] leading-[1.8] mb-5 whitespace-pre-line">
              {contactInfo.address}
            </p>

            {/* Phone */}
            <Link
              href={`tel:${contactInfo.phone}`}
              className="block text-white/38 text-[12.5px] mb-3 hover:text-white/70 transition-colors duration-200"
            >
              {contactInfo.phone}
            </Link>

            {/* Email */}
            <Link
              href={`mailto:${contactInfo.email}`}
              className="block text-white/38 text-[12.5px] hover:text-white/70 transition-colors duration-200"
            >
              {contactInfo.email}
            </Link>
          </div>

          {/* COL 4 — Newsletter */}
          <div>
            {/* Label */}
            <div className="inline-block border border-white/15 rounded-full px-4 py-2 mb-6">
              <span className="text-white/45 text-[11px] tracking-[0.12em]">
                Enter Your Email Address
              </span>
            </div>

            {/* Input + Button stacked */}
            <div className="flex flex-col gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                placeholder="your@email.com"
                className="w-full px-5 py-3.5 rounded-full bg-transparent border border-white/12 text-white text-[12.5px] placeholder-white/25 focus:outline-none focus:border-white/30 transition-colors duration-200"
              />

              <button
                onClick={handleSubmit}
                className="w-full py-3.5 bg-white text-black text-[12px] font-semibold tracking-[0.18em] uppercase rounded-full hover:bg-white/88 active:scale-[0.98] transition-all duration-200"
              >
                {submitted ? "Subscribed ✓" : "Subscribe Now"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── BOTTOM BAR ────────────────────────────────── */}
      <div className="border-t border-white/6">
        <div className="max-w-[1300px] mx-auto px-6 lg:px-16 xl:px-24 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* Copyright */}
          <p className="text-white/25 text-[11px] tracking-[0.04em]">
            © 2025 IFM Luxury Car. All rights reserved.
          </p>

          {/* Legal links */}
          <div className="flex items-center gap-5">
            <Link
              href="#"
              className="text-white/25 text-[11px] hover:text-white/50 transition-colors duration-200"
            >
              Privacy Policy
            </Link>
            <span className="text-white/15 text-[11px]">|</span>
            <Link
              href="#"
              className="text-white/25 text-[11px] hover:text-white/50 transition-colors duration-200"
            >
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}