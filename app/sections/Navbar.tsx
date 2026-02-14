"use client"
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation"; // ✅ Import usePathname

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Vehicles", href: "/vehicles" },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact-us" },
];

// ─── NAVBAR ──────────────────────────────────────────────
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname(); // ✅ Get current path

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Helper to check if link is active
  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/80 backdrop-blur-md border-b border-white/8 "
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 h-[64px] flex items-center justify-between">
        {/* Logo */}
        <a
        
          href="/"
          className="text-white text-[18px] tracking-[0.12em] uppercase font-light"
        >
          IFM Luxury Car
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
            
              key={link.label}
              href={link.href}
              className={`text-[12px] tracking-[0.08em] uppercase transition-colors duration-200 ${
                isActive(link.href)
                  ? "text-white font-medium" // ✅ Active link is white
                  : "text-white/60 hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Buttons */}
        <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
          <a  href="/login" className="px-5 py-2 border border-white/30 rounded-full text-white text-[11px] tracking-[0.12em] uppercase hover:bg-white/10 transition-all duration-200">
            Log In
          </a>
          <a  href="/vehicles" className="px-5 py-2 bg-white text-black text-[11px] font-semibold tracking-[0.12em] uppercase rounded-full hover:bg-white/88 transition-colors duration-200">
            Book now
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="lg:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span
            className={`block w-6 h-px bg-white transition-all duration-300 ${
              menuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block w-6 h-px bg-white transition-all duration-300 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-6 h-px bg-white transition-all duration-300 ${
              menuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-96 bg-black/95" : "max-h-0"
        }`}
      >
        <div className="px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
            
              key={link.label}
              href={link.href}
              className={`text-[13px] tracking-[0.1em] uppercase ${
                isActive(link.href)
                  ? "text-white font-medium" // ✅ Active link is white in mobile too
                  : "text-white/70 hover:text-white"
              }`}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}

          <div className="flex gap-4 pt-2 border-t border-white/10">
            <Link
             
              href="/login"
              className="px-5 py-2 border border-white/30 rounded-full text-white text-[11px] tracking-[0.12em] uppercase hover:bg-white/10 transition-all duration-200"
            >
              Log In
            </Link>
            <Link
             
              href="/vehicles"
              className="px-5 py-2 bg-white text-black text-[11px] font-semibold tracking-[0.12em] uppercase rounded-full hover:bg-white/88 transition-colors duration-200"
            >
              Book now
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}