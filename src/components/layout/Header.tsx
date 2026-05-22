"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { href: "/", label: "الرئيسية" },
  { href: "/about", label: "عن الدكتور" },
  { href: "/team", label: "فريق العمل" },
  { href: "/services", label: "الخدمات" },
  { href: "/contact", label: "التواصل" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-mist/50"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="group flex items-center gap-3">
              {/* Show logo only on transparent nav (dark bg = looks great) */}
              {!scrolled && (
                <div
                  className="relative w-12 h-12 rounded-full overflow-hidden transition-transform duration-300 group-hover:scale-105 shrink-0"
                  style={{ mixBlendMode: "screen", border: "1.5px solid rgba(184,149,106,0.5)" }}
                >
                  <Image
                    src="/images/dr-walid-gold-logo.jpg"
                    alt="شعار الدكتور وليد سرحان"
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </div>
              )}
              <div className="flex flex-col items-end">
                <span
                  className="text-lg font-black leading-none tracking-tight transition-colors"
                  style={{
                    fontFamily: "var(--font-tajawal)",
                    color: scrolled ? "var(--color-sage)" : "var(--color-cream)",
                  }}
                >
                  د. وليد سرحان
                </span>
                <span
                  className="text-xs font-medium tracking-widest uppercase transition-colors"
                  style={{
                    fontFamily: "var(--font-inter)",
                    color: scrolled ? "var(--color-gold)" : "rgba(184,149,106,0.9)",
                    letterSpacing: "0.15em",
                  }}
                >
                  Psychiatry
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="gold-underline transition-colors duration-300"
                  style={{
                    fontFamily: "var(--font-ibm)",
                    fontWeight: 500,
                    fontSize: "0.9rem",
                    color: scrolled ? "var(--color-sage)" : "rgba(247,243,237,0.9)",
                  }}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href="tel:+962788277441"
                className="flex items-center gap-2 px-5 py-2.5 rounded-full transition-all duration-300"
                style={{
                  fontFamily: "var(--font-ibm)",
                  fontWeight: 500,
                  fontSize: "1rem",
                  letterSpacing: "0.01em",
                  backgroundColor: "var(--color-gold)",
                  color: "white",
                }}
                aria-label="اتصل بنا"
              >
                <Phone size={15} />
                <span>اتصل الآن</span>
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden p-2 rounded-lg transition-colors"
              style={{ color: scrolled ? "var(--color-sage)" : "var(--color-cream)" }}
              aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="fixed inset-0 z-40 lg:hidden"
            style={{ backgroundColor: "var(--color-sage)" }}
          >
            <div className="flex flex-col items-center justify-center h-full gap-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="text-3xl font-black text-white/90 hover:text-white transition-colors"
                    style={{ fontFamily: "var(--font-tajawal)" }}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.a
                href="tel:+962788277441"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.4 }}
                className="mt-4 flex items-center gap-2 px-8 py-3 rounded-full"
                style={{
                  backgroundColor: "var(--color-gold)",
                  color: "white",
                  fontFamily: "var(--font-ibm)",
                  fontWeight: 500,
                  fontSize: "1rem",
                  letterSpacing: "0.01em",
                }}
              >
                <Phone size={18} />
                اتصل الآن
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
