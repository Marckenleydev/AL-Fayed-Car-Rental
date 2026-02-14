"use client";

import React, { useState, useEffect } from "react";
import { ChevronDown, Handbag, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import Link from "next/link";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Hide navbar on checkout page
  if (pathname.startsWith("/checkout")) return null;

  // Helper for active links
  const isActive = (path: string) => pathname === path;

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-white/90 backdrop-blur-md shadow-lg py-3"
          : "bg-white py-5"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left Navigation */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden lg:flex items-center text-[14px] font-normal w-1/3"
          >
            <Link 
              href="/" 
              className={`transition-colors tracking-wide uppercase mr-6 hover:text-primary ${
                isActive("/") ? "text-primary font-semibold" : ""
              }`}
            >
              Home
            </Link>
            <Link 
              href="/shop" 
              className={`transition-colors tracking-wide uppercase mr-6 hover:text-primary ${
                isActive("/shop") ? "text-primary font-semibold" : ""
              }`}
            >
              Vehicles
            </Link>
            <Link 
              href="/orders" 
              className={`transition-colors tracking-wide uppercase mr-6 hover:text-primary ${
                isActive("/orders") ? "text-primary font-semibold" : ""
              }`}
            >
              My Bookings
            </Link>
            <Link 
              href="/about" 
              className={`transition-colors tracking-wide uppercase mr-6 hover:text-primary ${
                isActive("/about") ? "text-primary font-semibold" : ""
              }`}
            >
              About Us
            </Link>
            <Link 
              href="/contact" 
              className={`transition-colors tracking-wide uppercase hover:text-primary ${
                isActive("/contact") ? "text-primary font-semibold" : ""
              }`}
            >
              Contact
            </Link>
          </motion.div>

          {/* Center Logo */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex-shrink-0 w-1/3 flex justify-center"
          >
            <Link href="/" className="block">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[60px] font-light tracking-wider whitespace-nowrap">
                Apex Auto
              </h1>
            </Link>
          </motion.div>

          {/* Right Navigation */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="hidden lg:flex items-center text-[14px] font-normal w-1/3 justify-end"
          >
            <Link 
              href="/cart" 
              className="transition-colors tracking-wide relative uppercase mr-6 hover:text-primary"
            >
              <Handbag size={20} />
              <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                0
              </span>
            </Link>

            <Link
              href="/register"
              className="group inline-flex items-center gap-2 px-6 py-2.5 border border-black/40 rounded-full text-black text-[12px] font-medium tracking-[0.15em] uppercase hover:bg-black hover:text-white transition-all duration-300"
            >
              Sign Up
            </Link>
          </motion.div>

          {/* Mobile Menu Button */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-md hover:bg-gray-100 transition-colors"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="lg:hidden border-t border-gray-200 overflow-hidden bg-white"
          >
            <motion.div
              initial="closed"
              animate="open"
              exit="closed"
              variants={{
                open: {
                  transition: { staggerChildren: 0.07, delayChildren: 0.1 },
                },
                closed: {
                  transition: { staggerChildren: 0.05, staggerDirection: -1 },
                },
              }}
              className="px-4 pt-4 pb-6 space-y-4"
            >
              <motion.div
                variants={{
                  open: { opacity: 1, x: 0 },
                  closed: { opacity: 0, x: -20 },
                }}
              >
                <Link 
                  href="/" 
                  className={`block transition-colors text-sm font-medium tracking-wide uppercase py-2 hover:text-primary ${
                    isActive("/") ? "text-primary" : ""
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Home
                </Link>
              </motion.div>

              <motion.div
                variants={{
                  open: { opacity: 1, x: 0 },
                  closed: { opacity: 0, x: -20 },
                }}
              >
                <Link 
                  href="/shop" 
                  className={`block transition-colors text-sm font-medium tracking-wide uppercase py-2 hover:text-primary ${
                    isActive("/shop") ? "text-primary" : ""
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Vehicles
                </Link>
              </motion.div>

              <motion.div
                variants={{
                  open: { opacity: 1, x: 0 },
                  closed: { opacity: 0, x: -20 },
                }}
              >
                <Link 
                  href="/orders" 
                  className={`block transition-colors text-sm font-medium tracking-wide uppercase py-2 hover:text-primary ${
                    isActive("/orders") ? "text-primary" : ""
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  My Bookings
                </Link>
              </motion.div>

              <motion.div
                variants={{
                  open: { opacity: 1, x: 0 },
                  closed: { opacity: 0, x: -20 },
                }}
              >
                <Link 
                  href="/about" 
                  className={`block transition-colors text-sm font-medium tracking-wide uppercase py-2 hover:text-primary ${
                    isActive("/about") ? "text-primary" : ""
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  About Us
                </Link>
              </motion.div>

              <motion.div
                variants={{
                  open: { opacity: 1, x: 0 },
                  closed: { opacity: 0, x: -20 },
                }}
              >
                <Link 
                  href="/contact" 
                  className={`block transition-colors text-sm font-medium tracking-wide uppercase py-2 hover:text-primary ${
                    isActive("/contact") ? "text-primary" : ""
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Contact
                </Link>
              </motion.div>

              <motion.div
                variants={{
                  open: { opacity: 1, x: 0 },
                  closed: { opacity: 0, x: -20 },
                }}
                className="pt-4 border-t border-gray-200"
              >
                <Link 
                  href="/register" 
                  className="block w-full text-center px-6 py-3 border border-black/40 rounded-full text-black text-sm font-medium tracking-wide uppercase hover:bg-black hover:text-white transition-all duration-300"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Sign Up
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}