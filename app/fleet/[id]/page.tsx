"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { CARS } from "@/app/data";
import { Navbar } from "@/app/sections/Navbar";
import { useInView } from "@/app/utils/homeUtil";
import { useParams } from "next/navigation";

// ══════════════════════════════════════════════
// HOOKS
// ══════════════════════════════════════════════



// ══════════════════════════════════════════════
// ICONS
// ══════════════════════════════════════════════
const IconSpeed = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.3} viewBox="0 0 24 24">
    <path strokeLinecap="round" d="M12 2a10 10 0 100 20A10 10 0 0012 2z"/>
    <path strokeLinecap="round" d="M12 12l4-4"/>
    <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/>
  </svg>
);
const IconGear = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.3} viewBox="0 0 24 24">
    <rect x="3" y="3" width="3.5" height="3.5" rx="0.4"/>
    <rect x="10.25" y="3" width="3.5" height="3.5" rx="0.4"/>
    <rect x="17.5" y="3" width="3.5" height="3.5" rx="0.4"/>
    <rect x="10.25" y="17.5" width="3.5" height="3.5" rx="0.4"/>
    <path strokeLinecap="round" d="M4.75 6.5v3.5a2 2 0 002 2h3.5m5-6v3.5a2 2 0 01-2 2H10.25m2 0v4"/>
  </svg>
);
const IconFuel = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.3} viewBox="0 0 24 24">
    <path strokeLinecap="round" d="M4 22V6a2 2 0 012-2h7a2 2 0 012 2v4l2-2 2 2v7.5a2 2 0 01-2 2H6a2 2 0 01-2-2z"/>
    <path strokeLinecap="round" d="M9 10.5h4"/>
  </svg>
);
const IconSeats = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.3} viewBox="0 0 24 24">
    <path strokeLinecap="round" d="M5 9.5V6a2 2 0 012-2h3a2 2 0 012 2v3.5L14 16H4L5 9.5z"/>
    <path strokeLinecap="round" d="M4.5 16v3m9 0v-3"/>
  </svg>
);
const IconCalendar = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.3} viewBox="0 0 24 24">
    <rect x="3" y="4" width="18" height="18" rx="2"/>
    <path strokeLinecap="round" d="M3 9h18M8 2v4M16 2v4"/>
  </svg>
);
const IconShield = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.3} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 2L3 7v5c0 5.25 3.75 10.15 9 11.25C17.25 22.15 21 17.25 21 12V7L12 2z"/>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4"/>
  </svg>
);
const IconLocation = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.3} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
    <circle cx="12" cy="9" r="2.5"/>
  </svg>
);
const IconStar = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
  </svg>
);
const IconArrow = () => (
  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
  </svg>
);
const IconChevronLeft = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"/>
  </svg>
);
const IconCheck = () => (
  <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/>
  </svg>
);

// ══════════════════════════════════════════════
// DATA  (imported from fleet — same source)
// ══════════════════════════════════════════════
type Car = {
  id: number; name: string; year: string; category: string;
  image: string; tag: string | null; available: boolean; pricePerDay: number;
  specs: { speed: string; transmission: string; fuel: string; seats: string };
};



// Extra detail data per car id
const CAR_DETAILS: Record<number, {
  description: string;
  features: string[];
  fullSpecs: { label: string; value: string }[];
  reviews: { name: string; rating: number; comment: string; date: string }[];
}> = {
  1: {
    description: "The Porsche 911 GT3 is the ultimate driver's machine — a track-bred sports car that delivers an exhilarating experience on every road. With its naturally aspirated flat-six engine howling at 9,000 RPM and precision-tuned chassis, every input is rewarded with razor-sharp responses.",
    features: ["Naturally Aspirated Flat-Six", "PDK Dual-Clutch Gearbox", "Carbon Ceramic Brakes", "Sports Chrono Package", "Rear-Wheel Drive", "Active Rear-Axle Steering", "Roll Cage Option", "Track Data Logger"],
    fullSpecs: [{ label: "Engine", value: "4.0L Flat-Six NA" }, { label: "Power", value: "510 hp" }, { label: "Torque", value: "470 Nm" }, { label: "0–100 km/h", value: "3.4 sec" }, { label: "Top Speed", value: "318 km/h" }, { label: "Drive", value: "Rear-Wheel" }, { label: "Gearbox", value: "7-Speed PDK" }, { label: "Weight", value: "1,435 kg" }],
    reviews: [{ name: "James T.", rating: 5, comment: "Absolutely incredible experience. The GT3 is everything I dreamed of — the sound, the feel, the precision. Stratos Drive made it seamless.", date: "Jan 2025" }, { name: "Sophie L.", rating: 5, comment: "Delivered to my hotel on time, immaculate condition. Worth every penny for a weekend escape.", date: "Dec 2024" }, { name: "Khalid A.", rating: 4, comment: "A masterpiece of engineering. The car was perfect, delivery was prompt. Would book again.", date: "Nov 2024" }],
  },
};

// Generic fallback details
function getDetails(car: Car) {
  return CAR_DETAILS[car.id] ?? {
    description: `The ${car.name} represents the pinnacle of ${car.category.toLowerCase()} automotive engineering. Meticulously maintained and presented, this vehicle delivers an unmatched combination of performance, comfort, and prestige — perfectly suited for any occasion.`,
    features: ["Premium Sound System", "Heated & Ventilated Seats", "Panoramic Sunroof", "Advanced Driver Assistance", "360° Camera System", "Keyless Entry & Start", "Full Leather Interior", "Climate Control"],
    fullSpecs: [{ label: "Category", value: car.specs.speed }, { label: "Transmission", value: car.specs.transmission }, { label: "Fuel Type", value: car.specs.fuel }, { label: "Seating", value: car.specs.seats }, { label: "Model Year", value: car.year }, { label: "Condition", value: "Immaculate" }, { label: "Delivery", value: "Available" }, { label: "Insurance", value: "Included" }],
    reviews: [{ name: "Marcus R.", rating: 5, comment: "Exceptional vehicle, pristine condition. Stratos Drive's concierge service made the whole experience effortless.", date: "Jan 2025" }, { name: "Elena V.", rating: 5, comment: "Perfect for our anniversary trip. The car exceeded expectations and the team was incredibly helpful.", date: "Dec 2024" }],
  };
}



// ══════════════════════════════════════════════
// BOOKING WIDGET
// ══════════════════════════════════════════════
function BookingWidget({ car }: { car: Car }) {
  const today = new Date().toISOString().split("T")[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];
  const [pickup,   setPickup]   = useState(today);
  const [dropoff,  setDropoff]  = useState(tomorrow);
  const [location, setLocation] = useState("Dubai Marina");

  const days = Math.max(1, Math.round((new Date(dropoff).getTime() - new Date(pickup).getTime()) / 86400000));
  const subtotal  = car.pricePerDay * days;
  const insurance = Math.round(subtotal * 0.1);
  const total     = subtotal + insurance;

  return (
    <div className="sticky top-[84px] border border-white/10 bg-[#111111] rounded-xl overflow-hidden">
      {/* Price header */}
      <div className="p-6 border-b border-white/8">
        <div className="flex items-end gap-2 mb-1">
          <span className="text-white font-bold text-[32px] leading-none" style={{ fontFamily: "'Helvetica Neue', Arial, sans-serif" }}>${car.pricePerDay}</span>
          <span className="text-white/40 text-[13px] mb-1">/ day</span>
        </div>
        {car.tag && (
          <div className="inline-flex items-center gap-1.5 mt-2 px-2.5 py-1 bg-white/6 border border-white/10 rounded-full">
            <span className="text-white/60 text-[10px] tracking-[0.16em] uppercase">{car.tag}</span>
          </div>
        )}
      </div>

      {/* Form */}
      <div className="p-6 flex flex-col gap-4">
        {/* Pickup date */}
        <div>
          <label className="text-white/40 text-[10px] tracking-[0.2em] uppercase block mb-2">Pick-Up Date</label>
          <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none"><IconCalendar /></div>
            <input type="date" value={pickup} min={today} onChange={(e) => setPickup(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-[#0d0d0d] border border-white/10 rounded-sm text-white text-[13px] focus:outline-none focus:border-white/25 transition-colors [color-scheme:dark]" />
          </div>
        </div>

        {/* Drop-off date */}
        <div>
          <label className="text-white/40 text-[10px] tracking-[0.2em] uppercase block mb-2">Drop-Off Date</label>
          <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none"><IconCalendar /></div>
            <input type="date" value={dropoff} min={pickup} onChange={(e) => setDropoff(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-[#0d0d0d] border border-white/10 rounded-sm text-white text-[13px] focus:outline-none focus:border-white/25 transition-colors [color-scheme:dark]" />
          </div>
        </div>

        {/* Pickup location */}
        <div>
          <label className="text-white/40 text-[10px] tracking-[0.2em] uppercase block mb-2">Pick-Up Location</label>
          <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none"><IconLocation /></div>
            <select value={location} onChange={(e) => setLocation(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-[#0d0d0d] border border-white/10 rounded-sm text-white text-[13px] focus:outline-none focus:border-white/25 transition-colors appearance-none">
              {["Dubai Marina", "Downtown Dubai", "Dubai International Airport", "Abu Dhabi", "Sharjah", "Home Delivery"].map((l) => (
                <option key={l} value={l} className="bg-[#111]">{l}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Price breakdown */}
        <div className="border-t border-white/8 pt-4 flex flex-col gap-2.5 mt-1">
          <div className="flex justify-between">
            <span className="text-white/40 text-[12.5px]">${car.pricePerDay} × {days} day{days > 1 ? "s" : ""}</span>
            <span className="text-white/70 text-[12.5px]">${subtotal.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-white/40 text-[12.5px]">Insurance & fees</span>
            <span className="text-white/70 text-[12.5px]">${insurance.toLocaleString()}</span>
          </div>
          <div className="flex justify-between pt-2 border-t border-white/8 mt-1">
            <span className="text-white font-semibold text-[13px]">Total</span>
            <span className="text-white font-bold text-[15px]">${total.toLocaleString()}</span>
          </div>
        </div>

        {/* Book button */}
        <button
          disabled={!car.available}
          className={`w-full py-4 rounded-sm text-[11.5px] font-semibold tracking-[0.22em] uppercase transition-all duration-300 mt-1 ${
            car.available
              ? "bg-white text-black hover:bg-white/88 active:scale-[0.98]"
              : "bg-white/8 text-white/20 cursor-not-allowed border border-white/8"
          }`}
        >
          {car.available ? "Reserve Now" : "Currently Unavailable"}
        </button>

        {/* Trust badges */}
        <div className="flex items-center justify-center gap-5 pt-1">
          {[{ icon: <IconShield />, label: "Insured" }, { icon: <IconCheck />, label: "No Hidden Fees" }].map((b) => (
            <div key={b.label} className="flex items-center gap-1.5 text-white/30">
              {b.icon}
              <span className="text-[10.5px] tracking-wide">{b.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════
// RELATED CARS
// ══════════════════════════════════════════════
function RelatedCard({ car }: { car: Car }) {
  const [hov, setHov] = useState(false);
  return (
    <Link href={`/fleet/${car.id}`}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      className={`flex flex-col border rounded-xl overflow-hidden transition-all duration-400 ${hov ? "border-white/22 bg-[#161616] -translate-y-1 shadow-xl shadow-black/50" : "border-white/8 bg-[#111111]"}`}
    >
      <div className="relative h-[160px] overflow-hidden">
        {car.tag && <div className="absolute top-2.5 left-2.5 z-10 px-2 py-0.5 bg-black/70 border border-white/12 rounded-full text-white/70 text-[9px] tracking-[0.16em] uppercase">{car.tag}</div>}
        <Image src={car.image} alt={car.name} fill className={`object-cover transition-transform duration-700 ${hov ? "scale-108" : "scale-100"}`} style={{ filter: "brightness(0.82)" }} />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent opacity-90" />
      </div>
      <div className="p-4">
        <h4 className="text-white text-[13px] font-semibold mb-1">{car.name} <span className="text-white/30 font-normal text-[12px]">— {car.year}</span></h4>
        <div className="flex items-center justify-between mt-3">
          <span className="text-white font-bold text-[15px]">${car.pricePerDay}<span className="text-white/35 font-normal text-[10px] ml-1">/ day</span></span>
          <span className="text-white/40 text-[10px] tracking-[0.12em] uppercase">{car.category}</span>
        </div>
      </div>
    </Link>
  );
}

// ══════════════════════════════════════════════
// MAIN PAGE  — accepts `id` prop (or use params)
// ══════════════════════════════════════════════
export default function CarDetailPage() {
     const params = useParams(); // ✅ Get ID from URL
  const carId = parseInt(params.id as string);
    
  const car = CARS.find((c) => c.id === carId) ?? CARS[0];
  const details = getDetails(car);
  const related = CARS.filter((c) => c.id !== car.id && c.category === car.category).slice(0, 3);

  const [activeTab, setActiveTab] = useState<"overview" | "specs" | "reviews">("overview");
  const [activeImg, setActiveImg] = useState(0);

  const infoRef     = useInView(0.05);
  const tabsRef     = useInView(0.05);
  const relatedRef  = useInView(0.05);

  // Mock gallery: same image at different crops (replace with real gallery)
  const gallery = [car.image, car.image.replace("w=1200", "w=900"), car.image.replace("q=90", "q=70"), car.image];

  const tabs = ["overview", "specs", "reviews"] as const;

  return (
    <div className="bg-[#080808] min-h-screen">
      <Navbar />

      {/* ══ BREADCRUMB ════════════════════════════ */}
      <div className="pt-[80px] bg-[#080808]">
        <div className="max-w-[1300px] mx-auto px-6 lg:px-16 xl:px-24 py-4">
          <div className="flex items-center gap-2 text-[11px] tracking-[0.08em] text-white/35">
            <Link href="/"     className="hover:text-white/65 transition-colors">Home</Link>
            <span>/</span>
            <Link href="/fleet" className="hover:text-white/65 transition-colors">Our Fleet</Link>
            <span>/</span>
            <span className="text-white/60">{car.name}</span>
          </div>
        </div>
      </div>

      {/* ══ HERO IMAGE GALLERY ════════════════════ */}
      <section className="max-w-[1300px] mx-auto px-6 lg:px-16 xl:px-24 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_200px] gap-4">
          {/* Main image */}
          <div className="relative aspect-[16/9] lg:aspect-[3/2] overflow-hidden rounded-xl">
            {car.tag && (
              <div className="absolute top-4 left-4 z-10 px-3 py-1.5 bg-black/70 backdrop-blur-sm border border-white/15 rounded-full text-white/80 text-[10px] tracking-[0.18em] uppercase">
                {car.tag}
              </div>
            )}
            {!car.available && (
              <div className="absolute inset-0 z-10 bg-black/55 flex items-center justify-center rounded-xl">
                <span className="text-white/70 text-[12px] tracking-[0.2em] uppercase border border-white/20 px-5 py-2 rounded-full">Currently Unavailable</span>
              </div>
            )}
            <Image src={gallery[activeImg]} alt={car.name} fill className="object-cover" style={{ filter: "brightness(0.88)" }} priority />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-xl" />
          </div>

          {/* Thumbnail strip */}
          <div className="flex lg:flex-col gap-3 overflow-x-auto lg:overflow-y-auto lg:max-h-[400px]">
            {gallery.map((img, i) => (
              <button key={i} onClick={() => setActiveImg(i)}
                className={`flex-shrink-0 relative w-[100px] h-[72px] lg:w-full lg:h-[88px] rounded-lg overflow-hidden border-2 transition-all duration-200 ${activeImg === i ? "border-white/60" : "border-white/10 hover:border-white/30"}`}
              >
                <Image src={img} alt={`View ${i + 1}`} fill className="object-cover" style={{ filter: "brightness(0.75)" }} />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ══ MAIN CONTENT + BOOKING ════════════════ */}
      <section ref={infoRef.ref} className="max-w-[1300px] mx-auto px-6 lg:px-16 xl:px-24 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-10 lg:gap-14 items-start">

          {/* LEFT: Info */}
          <div>
            {/* Name + rating */}
            <div
              className="mb-8 transition-all duration-700"
              style={{ opacity: infoRef.inView ? 1 : 0, transform: infoRef.inView ? "translateY(0)" : "translateY(24px)" }}
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="w-4 h-px bg-white/40" />
                <span className="text-white/45 text-[10px] tracking-[0.3em] uppercase">{car.category}</span>
                <span className="text-white/20 text-[10px]">·</span>
                <span className="text-white/45 text-[10px] tracking-[0.3em] uppercase">{car.year}</span>
              </div>

              <h1 className="text-white font-bold leading-[1.05] mb-4" style={{ fontSize: "clamp(28px, 4vw, 52px)", fontFamily: "'Helvetica Neue', Arial, sans-serif" }}>
                {car.name}
              </h1>

              {/* Star rating */}
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-0.5 text-white/70">
                  {Array.from({ length: 5 }).map((_, i) => <IconStar key={i} />)}
                </div>
                <span className="text-white/45 text-[12px]">4.9</span>
                <span className="text-white/25 text-[12px]">·</span>
                <span className="text-white/35 text-[12px]">{details.reviews.length} reviews</span>
              </div>
            </div>

            {/* 4 main specs pills */}
            <div
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10 transition-all duration-700"
              style={{ opacity: infoRef.inView ? 1 : 0, transform: infoRef.inView ? "translateY(0)" : "translateY(24px)", transitionDelay: "0.1s" }}
            >
              {[
                { icon: <IconSpeed  />, label: "Type",          value: car.specs.speed },
                { icon: <IconGear   />, label: "Transmission",  value: car.specs.transmission },
                { icon: <IconFuel   />, label: "Fuel",          value: car.specs.fuel },
                { icon: <IconSeats  />, label: "Seats",         value: car.specs.seats },
              ].map((s) => (
                <div key={s.label} className="flex flex-col items-center gap-2 p-4 border border-white/8 bg-[#111111] rounded-xl">
                  <div className="text-white/35">{s.icon}</div>
                  <span className="text-white/35 text-[9.5px] tracking-[0.18em] uppercase">{s.label}</span>
                  <span className="text-white text-[12px] font-medium text-center leading-tight">{s.value}</span>
                </div>
              ))}
            </div>

            {/* Tabs */}
            <div
              ref={tabsRef.ref}
              className="transition-all duration-700"
              style={{ opacity: tabsRef.inView ? 1 : 0, transform: tabsRef.inView ? "translateY(0)" : "translateY(20px)" }}
            >
              {/* Tab buttons */}
              <div className="flex items-center gap-0 border-b border-white/8 mb-8">
                {tabs.map((tab) => (
                  <button key={tab} onClick={() => setActiveTab(tab)}
                    className={`px-5 py-3 text-[11px] font-medium tracking-[0.14em] uppercase transition-all duration-200 border-b-2 -mb-px ${
                      activeTab === tab ? "text-white border-white" : "text-white/35 border-transparent hover:text-white/65"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Overview tab */}
              {activeTab === "overview" && (
                <div className="space-y-8">
                  <p className="text-white/50 text-[13.5px] leading-[1.9]">{details.description}</p>
                  <div>
                    <h3 className="text-white font-semibold text-[14px] mb-5 tracking-wide">Included Features</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {details.features.map((f) => (
                        <div key={f} className="flex items-center gap-3 text-white/50 text-[13px]">
                          <div className="text-white/40 flex-shrink-0"><IconCheck /></div>
                          {f}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Specs tab */}
              {activeTab === "specs" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-0 border border-white/8 rounded-xl overflow-hidden">
                  {details.fullSpecs.map((s, i) => (
                    <div key={s.label} className={`flex items-center justify-between px-5 py-4 ${i % 2 === 0 ? "bg-white/[0.02]" : "bg-transparent"} border-b border-white/6 last:border-b-0`}>
                      <span className="text-white/40 text-[12px] tracking-[0.06em]">{s.label}</span>
                      <span className="text-white text-[13px] font-medium">{s.value}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Reviews tab */}
              {activeTab === "reviews" && (
                <div className="space-y-5">
                  {details.reviews.map((r, i) => (
                    <div key={i} className="p-5 border border-white/8 bg-[#111111] rounded-xl">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <p className="text-white font-medium text-[13px]">{r.name}</p>
                          <p className="text-white/30 text-[11px] mt-0.5">{r.date}</p>
                        </div>
                        <div className="flex items-center gap-0.5 text-white/60">
                          {Array.from({ length: r.rating }).map((_, i) => <IconStar key={i} />)}
                        </div>
                      </div>
                      <p className="text-white/45 text-[13px] leading-[1.8]">{r.comment}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* RIGHT: Booking widget */}
          <div className="transition-all duration-700" style={{ opacity: infoRef.inView ? 1 : 0, transform: infoRef.inView ? "translateY(0)" : "translateY(24px)", transitionDelay: "0.15s" }}>
            <BookingWidget car={car} />
          </div>
        </div>
      </section>

      {/* ══ RELATED VEHICLES ══════════════════════ */}
      {related.length > 0 && (
        <section ref={relatedRef.ref} className="bg-[#0a0a0a] border-t border-white/5 py-20">
          <div className="max-w-[1300px] mx-auto px-6 lg:px-16 xl:px-24">
            {/* Header */}
            <div className="flex items-end justify-between mb-10 transition-all duration-700" style={{ opacity: relatedRef.inView ? 1 : 0, transform: relatedRef.inView ? "translateY(0)" : "translateY(20px)" }}>
              <div>
                <div className="flex items-center gap-2 mb-3"><span className="w-4 h-px bg-white/40" /><span className="text-white/45 text-[10px] tracking-[0.3em] uppercase">Similar Vehicles</span></div>
                <h2 className="text-white font-bold" style={{ fontSize: "clamp(20px, 3vw, 36px)", fontFamily: "'Helvetica Neue', Arial, sans-serif" }}>You May Also Like</h2>
              </div>
              <Link href="/vehicles" className="group hidden sm:inline-flex items-center gap-2 text-white/40 text-[11px] tracking-[0.14em] uppercase hover:text-white transition-colors">
                View All Fleet <span className="group-hover:translate-x-1 transition-transform duration-200"><IconArrow /></span>
              </Link>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((c, i) => (
                <div key={c.id} className="transition-all duration-700" style={{ opacity: relatedRef.inView ? 1 : 0, transform: relatedRef.inView ? "translateY(0)" : "translateY(32px)", transitionDelay: `${i * 0.1}s` }}>
                  <RelatedCard car={c} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ══ BACK TO FLEET ═════════════════════════ */}
      <div className="bg-[#080808] py-10 border-t border-white/5">
        <div className="max-w-[1300px] mx-auto px-6 lg:px-16 xl:px-24">
          <Link href="/fleet" className="group inline-flex items-center gap-2 text-white/35 text-[11px] tracking-[0.14em] uppercase hover:text-white transition-colors duration-200">
            <span className="group-hover:-translate-x-1 transition-transform duration-200"><IconChevronLeft /></span>
            Back to Fleet
          </Link>
        </div>
      </div>
    </div>
  );
}