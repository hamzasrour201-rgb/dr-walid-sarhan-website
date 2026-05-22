"use client";

import { useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import Image from "next/image";
import { ChevronDown, MessageCircle } from "lucide-react";

const name = "Dr. Walid Sarhan";
const letters = name.split("");

function LetterReveal() {
  return (
    <span className="inline-block leading-none" aria-label={name}>
      {letters.map((char, i) => (
        <motion.span
          key={i}
          initial={{ y: 60, opacity: 0, filter: "blur(8px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          transition={{
            delay: 0.5 + i * 0.05,
            duration: 0.7,
            ease: [0.25, 0.1, 0.25, 1],
          }}
          style={{ display: char === " " ? "inline" : "inline-block" }}
        >
          {char === " " ? " " : char}
        </motion.span>
      ))}
    </span>
  );
}

export default function Hero() {
  const controls = useAnimation();
  useEffect(() => { controls.start("visible"); }, [controls]);

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ backgroundColor: "var(--color-sage)" }}
      aria-label="القسم الرئيسي"
    >
      {/* ─── SVG Mist + Noise Background ─── */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
          <defs>
            <filter id="h-noise">
              <feTurbulence type="fractalNoise" baseFrequency="0.011 0.014" numOctaves="4" seed="5" result="noise" />
              <feColorMatrix in="noise" type="saturate" values="0" />
              <feComponentTransfer><feFuncA type="linear" slope="0.05" /></feComponentTransfer>
            </filter>
            <radialGradient id="mist1" cx="65%" cy="35%" r="55%">
              <stop offset="0%" stopColor="#5A7070" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#2A3A3A" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="mist2" cx="25%" cy="75%" r="45%">
              <stop offset="0%" stopColor="#B8956A" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#3A4A4A" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#mist1)" />
          <rect width="100%" height="100%" fill="url(#mist2)" />
          <rect width="100%" height="100%" filter="url(#h-noise)" />
        </svg>

        {/* Neuron ambient lines */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.05]" xmlns="http://www.w3.org/2000/svg">
          <line x1="5%" y1="0%" x2="55%" y2="100%" stroke="#B8956A" strokeWidth="0.6" />
          <line x1="95%" y1="0%" x2="40%" y2="100%" stroke="#B8956A" strokeWidth="0.6" />
          <line x1="50%" y1="0%" x2="85%" y2="100%" stroke="#B8956A" strokeWidth="0.4" />
          <circle cx="30%" cy="45%" r="180" stroke="#B8956A" strokeWidth="0.5" fill="none" />
        </svg>

        {/* Floating particles */}
        {[
          { top: "18%", right: "28%", size: 10, cls: "particle-a" },
          { top: "62%", right: "42%", size: 6, cls: "particle-b" },
          { top: "38%", left: "12%", size: 14, cls: "particle-c" },
          { top: "78%", right: "18%", size: 5, cls: "particle-a" },
          { top: "12%", left: "32%", size: 8, cls: "particle-b" },
        ].map((p, i) => (
          <div
            key={i}
            className={`absolute rounded-full ${p.cls}`}
            style={{
              width: p.size, height: p.size,
              top: p.top,
              right: "right" in p ? p.right : undefined,
              left: "left" in p ? p.left : undefined,
              background: "radial-gradient(circle, rgba(184,149,106,0.5), transparent)",
            }}
          />
        ))}
      </div>

      {/* ─── Content ─── */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full pt-24 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-6 items-center min-h-[82vh]">

          {/* Portrait (RTL: visually left = end column) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.3, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
            className="order-first lg:order-last flex justify-center lg:justify-start"
          >
            <div className="relative">
              {/* Breathing glow ring */}
              <div
                className="absolute inset-0 rounded-2xl breathe pointer-events-none"
                style={{
                  background: "radial-gradient(ellipse at center, rgba(184,149,106,0.35) 0%, transparent 70%)",
                  transform: "scale(1.12)",
                }}
                aria-hidden="true"
              />

              {/* Portrait card */}
              <div
                className="relative w-72 h-96 md:w-80 md:h-[26rem] lg:w-[320px] lg:h-[460px] rounded-2xl overflow-hidden shadow-2xl"
                style={{ border: "1px solid rgba(184,149,106,0.3)" }}
              >
                <Image
                  src="/images/dr-walid-portrait.jpg"
                  alt="الدكتور وليد سرحان - مستشار أول في الطب النفسي"
                  fill
                  className="object-cover object-top"
                  priority
                  sizes="(max-width: 768px) 288px, 320px"
                />

                {/* Overlay gradient */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: "linear-gradient(to top, rgba(42,56,56,0.85) 0%, rgba(42,56,56,0.2) 45%, transparent 75%)",
                  }}
                />

                {/* Credential badge */}
                <div
                  className="absolute bottom-4 right-4 left-4 rounded-xl px-4 py-3"
                  style={{
                    backgroundColor: "rgba(42,56,56,0.75)",
                    backdropFilter: "blur(16px)",
                    border: "1px solid rgba(184,149,106,0.35)",
                  }}
                >
                  <p
                    className="text-sm font-bold"
                    style={{ color: "var(--color-gold)", fontFamily: "var(--font-tajawal)" }}
                  >
                    زميل الكلية الملكية للأطباء النفسيين
                  </p>
                  <p
                    className="text-xs mt-0.5 opacity-70"
                    style={{ color: "var(--color-cream)", fontFamily: "var(--font-inter)", fontStyle: "italic" }}
                  >
                    Royal College of Psychiatrists, UK
                  </p>
                </div>
              </div>

              {/* Floating +45 badge */}
              <motion.div
                initial={{ opacity: 0, x: 20, scale: 0.8 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ delay: 1.9, duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
                className="absolute -right-5 top-10 rounded-2xl px-4 py-4 shadow-2xl hidden md:flex flex-col items-center"
                style={{ backgroundColor: "white", minWidth: "110px" }}
                aria-label="More than 45 years of experience"
              >
                <span
                  className="text-3xl font-black leading-none"
                  style={{ color: "var(--color-sage)", fontFamily: "var(--font-tajawal)" }}
                >
                  +45
                </span>
                <span
                  className="text-center mt-1 leading-tight"
                  style={{ color: "rgba(58,74,74,0.6)", fontFamily: "var(--font-ibm)", fontWeight: 400, fontSize: "0.9rem" }}
                >
                  سنة خبرة
                </span>
              </motion.div>

              {/* APA badge */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 2.1, duration: 0.6 }}
                className="absolute -left-4 bottom-20 hidden lg:flex items-center gap-2 px-3 py-2 rounded-xl shadow-xl"
                style={{ backgroundColor: "var(--color-gold)" }}
              >
                <span
                  className="text-xs font-bold text-white"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  APA Distinguished Fellow
                </span>
              </motion.div>
            </div>
          </motion.div>

          {/* Text content (RTL: visually right = start column) */}
          <div className="order-last lg:order-first" dir="ltr">
            {/* Pre-title */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.6 }}
              className="flex items-center gap-3 mb-5"
            >
              <div className="h-px w-10" style={{ backgroundColor: "var(--color-gold)" }} />
              <span
                className="text-xs tracking-[0.2em] uppercase"
                style={{ color: "var(--color-gold)", fontFamily: "var(--font-inter)" }}
              >
                Senior Psychiatry Consultant
              </span>
            </motion.div>

            {/* Main headline — English Cormorant Garamond italic */}
            <h1
              className="mb-4"
              style={{
                color: "#FFFFFF",
                fontFamily: "var(--font-cormorant)",
                fontStyle: "italic",
                fontWeight: 700,
                fontSize: "clamp(2.8rem, 4.5vw, 4rem)",
                letterSpacing: "0.02em",
                lineHeight: 1.1,
              }}
            >
              <LetterReveal />
            </h1>

            {/* Arabic subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
              dir="rtl"
              className="mb-4"
              style={{
                color: "#FFFFFF",
                fontFamily: "var(--font-ibm)",
                fontWeight: 500,
                fontSize: "1.2rem",
                lineHeight: 1.5,
              }}
            >
              مستشار أول في الطب النفسي
            </motion.p>

            {/* English tagline */}
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.7, duration: 0.6 }}
              className="mb-10"
              style={{
                color: "var(--color-gold)",
                fontFamily: "var(--font-cormorant)",
                fontStyle: "italic",
                fontWeight: 500,
                fontSize: "1.1rem",
                letterSpacing: "0.03em",
              }}
            >
              Healing Minds for Over 45 Years
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.9, duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
              className="flex flex-wrap gap-4 mb-10"
            >
              <a
                href="https://wa.me/962788277441"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                style={{
                  backgroundColor: "var(--color-gold)",
                  color: "white",
                  fontFamily: "var(--font-ibm)",
                  fontWeight: 500,
                  fontSize: "1rem",
                  letterSpacing: "0.01em",
                  boxShadow: "0 8px 32px rgba(184,149,106,0.4)",
                }}
                aria-label="Book a consultation via WhatsApp"
              >
                <MessageCircle size={18} className="group-hover:rotate-12 transition-transform duration-300" aria-hidden="true" />
                احجز استشارة
              </a>
              <a
                href="/about"
                className="group flex items-center gap-3 px-8 py-4 rounded-full transition-all duration-300 hover:bg-white/10"
                style={{
                  color: "var(--color-cream)",
                  border: "1px solid rgba(247,243,237,0.28)",
                  fontFamily: "var(--font-ibm)",
                  fontWeight: 500,
                  fontSize: "1rem",
                  letterSpacing: "0.01em",
                }}
              >
                تعرّف علينا
              </a>
            </motion.div>

            {/* Credential pills */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.2, duration: 0.8 }}
              className="flex flex-wrap gap-3"
            >
              {[
                "Royal College of Psychiatrists",
                "American Psychiatric Association",
                "World Psychiatric Association",
              ].map((cred) => (
                <span
                  key={cred}
                  className="text-xs px-3 py-1.5 rounded-full"
                  style={{
                    color: "rgba(247,243,237,0.55)",
                    border: "1px solid rgba(184,149,106,0.2)",
                    fontFamily: "var(--font-inter)",
                    letterSpacing: "0.03em",
                  }}
                >
                  {cred}
                </span>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.6, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
          aria-hidden="true"
        >
          <span
            className="text-xs tracking-[0.2em] uppercase"
            style={{ color: "rgba(184,149,106,0.55)", fontFamily: "var(--font-inter)" }}
          >
            Scroll
          </span>
          <ChevronDown size={18} className="scroll-indicator" style={{ color: "var(--color-gold)", opacity: 0.7 }} />
        </motion.div>
      </div>
    </section>
  );
}
