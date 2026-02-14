"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "../sections/Navbar";
import Footer from "../components/Footer";

// ══════════════════════════════════════════════
// HOOKS
// ══════════════════════════════════════════════
function useInView(threshold = 0.08) {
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

function useScrolled() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return scrolled;
}

// ══════════════════════════════════════════════
// ICONS
// ══════════════════════════════════════════════
const IconSpeed = () => (
  <svg className="w-[15px] h-[15px]" fill="none" stroke="currentColor" strokeWidth={1.3} viewBox="0 0 24 24">
    <path strokeLinecap="round" d="M12 2a10 10 0 100 20A10 10 0 0012 2z"/>
    <path strokeLinecap="round" d="M12 12l4-4"/>
    <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/>
  </svg>
);
const IconGear = () => (
  <svg className="w-[15px] h-[15px]" fill="none" stroke="currentColor" strokeWidth={1.3} viewBox="0 0 24 24">
    <rect x="3" y="3" width="3.5" height="3.5" rx="0.4"/><rect x="10.25" y="3" width="3.5" height="3.5" rx="0.4"/>
    <rect x="17.5" y="3" width="3.5" height="3.5" rx="0.4"/><rect x="10.25" y="17.5" width="3.5" height="3.5" rx="0.4"/>
    <path strokeLinecap="round" d="M4.75 6.5v3.5a2 2 0 002 2h3.5m5-6v3.5a2 2 0 01-2 2H10.25m2 0v4"/>
  </svg>
);
const IconFuel = () => (
  <svg className="w-[15px] h-[15px]" fill="none" stroke="currentColor" strokeWidth={1.3} viewBox="0 0 24 24">
    <path strokeLinecap="round" d="M4 22V6a2 2 0 012-2h7a2 2 0 012 2v4l2-2 2 2v7.5a2 2 0 01-2 2H6a2 2 0 01-2-2z"/>
    <path strokeLinecap="round" d="M9 10.5h4"/>
  </svg>
);
const IconSeats = () => (
  <svg className="w-[15px] h-[15px]" fill="none" stroke="currentColor" strokeWidth={1.3} viewBox="0 0 24 24">
    <path strokeLinecap="round" d="M5 9.5V6a2 2 0 012-2h3a2 2 0 012 2v3.5L14 16H4L5 9.5z"/>
    <path strokeLinecap="round" d="M4.5 16v3m9 0v-3"/>
  </svg>
);
const IconSearch = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24">
    <circle cx="11" cy="11" r="7.5"/><path strokeLinecap="round" d="M21 21l-4.5-4.5"/>
  </svg>
);
const IconChevron = ({ dir = "down" }: { dir?: "down" | "up" | "left" | "right" }) => {
  const rot = { down: 0, up: 180, left: 90, right: -90 }[dir];
  return (
    <svg className="w-3.5 h-3.5" style={{ transform: `rotate(${rot}deg)` }} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/>
    </svg>
  );
};
const IconArrow = () => (
  <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
  </svg>
);

// ══════════════════════════════════════════════
// DATA
// ══════════════════════════════════════════════
type Car = {
  id: number; name: string; year: string; category: string;
  image: string; tag: string | null; available: boolean; pricePerDay: number;
  specs: { speed: string; transmission: string; fuel: string; seats: string };
};

const CARS: Car[] = [
  { id: 1,  name: "Porsche 911 GT3",      year: "2025", category: "Sports",   tag: "Featured",  available: true,  pricePerDay: 980,  image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80",  specs: { speed: "Sports Car",    transmission: "Automatic",  fuel: "Petrol",   seats: "2 Seats" } },
  { id: 2,  name: "BMW 7 Series",         year: "2025", category: "Sedan",    tag: "Popular",   available: true,  pricePerDay: 650,  image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80",  specs: { speed: "Luxury Car",    transmission: "Automatic",  fuel: "Hybrid",   seats: "5 Seats" } },
  { id: 3,  name: "Luxury Sedan",         year: "2025", category: "Sedan",    tag: null,        available: true,  pricePerDay: 720,  image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80",  specs: { speed: "Luxury Sedan",  transmission: "4-Manual",   fuel: "All Time", seats: "2+ Seats"} },
  { id: 4,  name: "Mercedes-AMG GT",      year: "2025", category: "Sports",   tag: "Premium",   available: true,  pricePerDay: 1100, image: "https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=800&q=80",  specs: { speed: "Sports Car",    transmission: "Automatic",  fuel: "Petrol",   seats: "2 Seats" } },
  { id: 5,  name: "Range Rover SVR",      year: "2025", category: "SUV",      tag: "Exclusive", available: true,  pricePerDay: 850,  image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80",  specs: { speed: "Luxury SUV",    transmission: "Automatic",  fuel: "Diesel",   seats: "5 Seats" } },
  { id: 6,  name: "Lamborghini Huracán",  year: "2025", category: "Sports",   tag: "Premium",   available: true,  pricePerDay: 1800, image: "https://images.unsplash.com/photo-1544636331-e92021d28a10?w=800&q=80",  specs: { speed: "Super Car",     transmission: "Automatic",  fuel: "Petrol",   seats: "2 Seats" } },
  { id: 7,  name: "Rolls-Royce Ghost",    year: "2025", category: "Sedan",    tag: "Ultra Lux", available: false, pricePerDay: 2200, image: "https://images.unsplash.com/photo-1631295868223-63265b40d9e4?w=800&q=80",  specs: { speed: "Luxury Car",    transmission: "Automatic",  fuel: "Petrol",   seats: "5 Seats" } },
  { id: 8,  name: "Tesla Model S Plaid",  year: "2025", category: "Electric", tag: "New",       available: true,  pricePerDay: 420,  image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&q=80",  specs: { speed: "EV Sedan",      transmission: "Auto-Drive", fuel: "Electric", seats: "5 Seats" } },
  { id: 9,  name: "Bentley Bentayga",     year: "2025", category: "SUV",      tag: "Exclusive", available: true,  pricePerDay: 1400, image: "https://images.unsplash.com/photo-1563720360172-67b8f3dce741?w=800&q=80",  specs: { speed: "Luxury SUV",    transmission: "Automatic",  fuel: "Petrol",   seats: "5 Seats" } },
  { id: 10, name: "Ferrari Roma",         year: "2025", category: "Sports",   tag: "Featured",  available: true,  pricePerDay: 1650, image: "https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=800&q=80",  specs: { speed: "Grand Tourer",  transmission: "Automatic",  fuel: "Petrol",   seats: "2 Seats" } },
  { id: 11, name: "Audi RS e-tron GT",    year: "2025", category: "Electric", tag: "New",       available: true,  pricePerDay: 580,  image: "https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?w=800&q=80",  specs: { speed: "EV Sports",     transmission: "Auto-Drive", fuel: "Electric", seats: "4 Seats" } },
  { id: 12, name: "Mercedes G-Wagon",     year: "2025", category: "SUV",      tag: "Popular",   available: false, pricePerDay: 750,  image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&q=80",  specs: { speed: "Luxury SUV",    transmission: "Automatic",  fuel: "Petrol",   seats: "5 Seats" } },
];

const CATEGORIES = ["All", "Sports", "Sedan", "SUV", "Electric"];
const SORT_OPTIONS = ["Price: Low → High", "Price: High → Low", "Name A–Z"];



// ══════════════════════════════════════════════
// CAR CARD  (pixel-perfect match to homepage)
// ══════════════════════════════════════════════
function CarCard({ car, index, inView, featured = false }: { car: Car; index: number; inView: boolean; featured?: boolean }) {
  const [hov, setHov] = useState(false);

  return (
    <div
      className="transition-all duration-700"
      style={{ opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(40px)", transitionDelay: `${(index % 3) * 0.12}s` }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      <div className={`flex flex-col h-full border rounded-xl overflow-hidden transition-all duration-400 ${hov ? "border-white/25 bg-[#161616] shadow-2xl shadow-black/60 -translate-y-1.5" : "border-white/8 bg-[#111111]"}`}>

        {/* ── Image ── */}
        <div className="relative h-[200px] overflow-hidden flex-shrink-0">
          {car.tag && (
            <div className="absolute top-3 left-3 z-10 px-2.5 py-1 bg-black/70 backdrop-blur-sm border border-white/12 rounded-full text-white/75 text-[9.5px] tracking-[0.18em] uppercase">
              {car.tag}
            </div>
          )}
          {!car.available && (
            <div className="absolute inset-0 z-10 bg-black/55 flex items-center justify-center">
              <span className="text-white/60 text-[11px] tracking-[0.2em] uppercase border border-white/20 px-3.5 py-1.5 rounded-full backdrop-blur-sm">
                Unavailable
              </span>
            </div>
          )}
          <Image
            src={car.image} alt={car.name} fill
            className={`object-cover transition-transform duration-700 ${hov ? "scale-110" : "scale-100"}`}
            style={{ filter: "brightness(0.82) contrast(1.05)" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent opacity-90" />
        </div>

        {/* ── Name row ── */}
        <div className="px-5 pt-4 pb-3">
          <h3 className="text-white font-semibold text-[14.5px] tracking-wide leading-snug" style={{ fontFamily: "'Helvetica Neue', Arial, sans-serif" }}>
            {car.name}
            <span className="text-white/35 font-normal text-[13px] ml-1.5">— {car.year}</span>
          </h3>
        </div>

        {/* ── Divider ── */}
        <div className="mx-5 h-px bg-white/8 flex-shrink-0" />

        {/* ── Specs row ── */}
        <div className="grid grid-cols-4 gap-0 px-4 py-3.5">
          {[
            { icon: <IconSpeed  />, label: car.specs.speed },
            { icon: <IconGear   />, label: car.specs.transmission },
            { icon: <IconFuel   />, label: car.specs.fuel },
            { icon: <IconSeats  />, label: car.specs.seats },
          ].map((s, i) => (
            <div key={i} className="flex flex-col items-center gap-1.5">
              <div className="text-white/30">{s.icon}</div>
              <span className="text-white/38 text-[9px] tracking-wide text-center leading-tight">{s.label}</span>
            </div>
          ))}
        </div>

        {/* ── Divider ── */}
        <div className="mx-5 h-px bg-white/8 flex-shrink-0" />

        {/* ── CTA button ── */}
        <div className="px-5 py-4 mt-auto">
          <Link
            href={car.available ? `/fleet/${car.id}` : "#"}
            className={`w-full flex items-center justify-center py-3 rounded-sm text-[10.5px] font-medium tracking-[0.2em] uppercase transition-all duration-300 ${
              !car.available
                ? "bg-transparent border border-white/8 text-white/20 cursor-not-allowed"
                : featured || index === 0
                ? "bg-white text-black hover:bg-white/88"
                : "bg-transparent border border-white/15 text-white/60 hover:border-white/35 hover:text-white"
            }`}
          >
            {!car.available ? "Unavailable" : featured || index === 0 ? "Select Vehicle" : "View Details"}
          </Link>
        </div>
      </div>
    </div>
  );
}



// ══════════════════════════════════════════════
// FLEET PAGE
// ══════════════════════════════════════════════
export default function FleetPage() {
  const [category, setCategory] = useState("All");
  const [sort,     setSort]     = useState(SORT_OPTIONS[0]);
  const [search,   setSearch]   = useState("");
  const [showSort, setShowSort] = useState(false);

  const heroRef = useInView(0.05);
  const gridRef = useInView(0.05);
  const ctaRef  = useInView(0.1);

  const cars = useMemo(() => {
    let list = [...CARS];
    if (category !== "All")      list = list.filter((c) => c.category === category);
    if (search.trim())            list = list.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()));
    if (sort === SORT_OPTIONS[0]) list.sort((a, b) => a.pricePerDay - b.pricePerDay);
    if (sort === SORT_OPTIONS[1]) list.sort((a, b) => b.pricePerDay - a.pricePerDay);
    if (sort === SORT_OPTIONS[2]) list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [category, sort, search]);

  return (
    <div className="bg-[#080808] min-h-screen">
      <Navbar />

      {/* ══ HERO ══════════════════════════════════ */}
      <section className="relative h-[52vh] min-h-[380px] flex items-end overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1600&q=80"
          alt="Fleet hero" fill priority className="object-cover" style={{ filter: "brightness(0.28)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/50 to-transparent" />

        <div ref={heroRef.ref} className="relative z-10 w-full max-w-[1300px] mx-auto px-6 lg:px-16 xl:px-24 pb-16">
          {/* Label */}
          <div
            className="flex items-center gap-2 mb-5 transition-all duration-700"
            style={{ opacity: heroRef.inView ? 1 : 0, transform: heroRef.inView ? "translateY(0)" : "translateY(16px)" }}
          >
            <span className="w-4 h-px bg-white/40" />
            <span className="text-white/50 text-[10px] tracking-[0.3em] uppercase">Our Fleet</span>
          </div>

          <h1
            className="text-white font-bold leading-[1.05] mb-4 font-semibold italic"
            style={{ fontSize: "clamp(32px, 5.5vw, 64px)", opacity: heroRef.inView ? 1 : 0, transform: heroRef.inView ? "translateY(0)" : "translateY(24px)", transition: "all 0.7s 0.08s" }}
          >
            Browse Our Elite Fleet
          </h1>

          <p
            className="text-white/45 text-[13px] leading-[1.85] max-w-[380px]"
            style={{ opacity: heroRef.inView ? 1 : 0, transition: "all 0.7s 0.16s" }}
          >
            From high-performance sport cars to refined executive saloons — our fleet fits every journey and lifestyle.
          </p>
        </div>
      </section>

      {/* ══ STICKY FILTER BAR ═════════════════════ */}
      <div className="sticky top-[64px] z-40 bg-[#0a0a0a]/96 backdrop-blur-md border-b border-white/6">
        <div className="max-w-[1300px] mx-auto px-6 lg:px-16 xl:px-24 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

            {/* Category pills */}
            <div className="flex items-center gap-2 flex-wrap">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 rounded-full text-[10.5px] font-medium tracking-[0.14em] uppercase transition-all duration-250 ${
                    category === cat
                      ? "bg-white text-black"
                      : "border border-white/14 text-white/50 hover:border-white/30 hover:text-white/80"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search + Sort */}
            <div className="flex items-center gap-3">
              {/* Search */}
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/28 pointer-events-none">
                  <IconSearch />
                </div>
                <input
                  type="text" value={search} onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search vehicles..."
                  className="w-44 sm:w-52 pl-9 pr-4 py-2 bg-white/5 border border-white/10 rounded-sm text-white/80 text-[12px] placeholder-white/22 focus:outline-none focus:border-white/22 transition-colors"
                />
                {search && (
                  <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/35 hover:text-white transition-colors text-[14px]">×</button>
                )}
              </div>

              {/* Sort */}
              <div className="relative">
                <button
                  onClick={() => setShowSort(!showSort)}
                  className="flex items-center gap-2 px-4 py-2 border border-white/14 rounded-sm text-white/50 text-[10.5px] tracking-[0.1em] uppercase hover:border-white/28 hover:text-white/75 transition-all"
                >
                  Sort
                  <IconChevron dir={showSort ? "up" : "down"} />
                </button>
                {showSort && (
                  <div className="absolute right-0 top-full mt-2 w-52 bg-[#141414] border border-white/10 rounded-sm overflow-hidden z-50 shadow-2xl shadow-black">
                    {SORT_OPTIONS.map((opt) => (
                      <button
                        key={opt} onClick={() => { setSort(opt); setShowSort(false); }}
                        className={`w-full text-left px-4 py-3 text-[12px] transition-colors ${sort === opt ? "text-white bg-white/8" : "text-white/45 hover:text-white hover:bg-white/4"}`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ══ RESULTS COUNT ════════════════════════ */}
      <div className="max-w-[1300px] mx-auto px-6 lg:px-16 xl:px-24 pt-8 pb-1">
        <p className="text-white/30 text-[12px] tracking-[0.06em]">
          <span className="text-white/60 font-medium">{cars.length}</span> vehicle{cars.length !== 1 ? "s" : ""} available
          {category !== "All" && <> · <span className="text-white/50">{category}</span></>}
          {search && <> · matching <span className="text-white/50">"{search}"</span></>}
        </p>
      </div>

      {/* ══ CAR GRID ═════════════════════════════ */}
      <section ref={gridRef.ref} className="max-w-[1300px] mx-auto px-6 lg:px-16 xl:px-24 pt-6 pb-24">
        {cars.length === 0 ? (
          <div className="py-36 text-center">
            <p className="text-white/25 text-[14px] mb-4">No vehicles match your search.</p>
            <button
              onClick={() => { setCategory("All"); setSearch(""); }}
              className="text-white/40 text-[12px] border border-white/14 px-5 py-2 rounded-sm hover:border-white/30 hover:text-white/65 transition-all"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {cars.map((car, i) => (
              <CarCard key={car.id} car={car} index={i} inView={gridRef.inView} featured={i === 0 && category === "All" && !search} />
            ))}
          </div>
        )}
      </section>

      {/* ══ BOTTOM CTA ═══════════════════════════ */}
      <section ref={ctaRef.ref} className="bg-[#0d0d0d] border-t border-white/5 py-20 text-center">
        <div
          className="max-w-[620px] mx-auto px-6 transition-all duration-700"
          style={{ opacity: ctaRef.inView ? 1 : 0, transform: ctaRef.inView ? "translateY(0)" : "translateY(24px)" }}
        >
          <div className="flex items-center justify-center gap-2 mb-5">
            <span className="w-4 h-px bg-white/35" />
            <span className="text-white/40 text-[10px] tracking-[0.28em] uppercase">Concierge Service</span>
            <span className="w-4 h-px bg-white/35" />
          </div>
          <h2 className="text-white font-bold mb-4" style={{ fontSize: "clamp(20px, 3.5vw, 40px)", fontFamily: "'Helvetica Neue', Arial, sans-serif" }}>
            Can't Find Your Perfect Vehicle?
          </h2>
          <p className="text-white/40 text-[13px] leading-[1.85] mb-8">
            Our concierge team will source any vehicle you desire. Reach out and we'll handle everything for you.
          </p>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-3 px-8 py-3.5 border border-white/25 rounded-sm text-white text-[11px] font-medium tracking-[0.2em] uppercase hover:bg-white hover:text-black transition-all duration-300"
          >
            Contact Concierge
            <span className="group-hover:translate-x-1 transition-transform duration-200"><IconArrow /></span>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}