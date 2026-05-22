"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MessageCircle, Phone } from "lucide-react";

export default function BookingCTA() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="relative py-28 overflow-hidden"
      style={{ backgroundColor: "var(--color-sage)" }}
      aria-label="احجز استشارة"
    >
      {/* Animated background */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {/* Radial glow */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(184,149,106,0.18) 0%, transparent 70%)",
          }}
        />
        {/* Neuron pattern */}
        <div className="absolute inset-0 neuron-bg opacity-60" />
        {/* Geometric lines */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.06]" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50%" cy="50%" r="200" stroke="#B8956A" strokeWidth="1" fill="none" />
          <circle cx="50%" cy="50%" r="300" stroke="#B8956A" strokeWidth="0.5" fill="none" />
          <circle cx="50%" cy="50%" r="400" stroke="#B8956A" strokeWidth="0.3" fill="none" />
        </svg>

        {/* Floating particles */}
        <div className="particle-a absolute w-3 h-3 rounded-full top-[20%] right-[15%]" style={{ backgroundColor: "rgba(184,149,106,0.3)" }} />
        <div className="particle-b absolute w-2 h-2 rounded-full top-[70%] right-[70%]" style={{ backgroundColor: "rgba(184,149,106,0.25)" }} />
        <div className="particle-c absolute w-4 h-4 rounded-full top-[50%] left-[10%]" style={{ backgroundColor: "rgba(184,149,106,0.2)" }} />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Top label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-3 mb-6"
        >
          <div className="h-px w-10" style={{ backgroundColor: "rgba(184,149,106,0.5)" }} />
          <span
            className="text-xs tracking-[0.2em] uppercase"
            style={{ color: "var(--color-gold)", fontFamily: "var(--font-inter)" }}
          >
            Book Your Consultation
          </span>
          <div className="h-px w-10" style={{ backgroundColor: "rgba(184,149,106,0.5)" }} />
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-white mb-6"
          style={{ fontFamily: "var(--font-tajawal)", fontWeight: 800, fontSize: "clamp(1.5rem, 3vw, 2.2rem)", letterSpacing: "-0.01em", lineHeight: 1.15 }}
        >
          خطوتك الأولى نحو السلام النفسي
          <br />
          <span style={{ color: "var(--color-gold)" }}>تبدأ هنا</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mb-12 max-w-2xl mx-auto"
          style={{
            color: "rgba(247,243,237,0.7)",
            fontFamily: "var(--font-ibm)",
            fontWeight: 400,
            fontSize: "1.2rem",
            lineHeight: 1.7,
          }}
        >
          رحلتك نحو الصحة النفسية تستحق أفضل رعاية. تواصل معنا اليوم وابدأ رحلة التعافي مع فريق متخصص يضع راحتك في المقام الأول.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="https://wa.me/962788277441"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-center gap-3 px-10 py-5 rounded-full transition-all duration-300 hover:scale-105"
            style={{
              backgroundColor: "var(--color-gold)",
              color: "white",
              fontFamily: "var(--font-ibm)",
              fontWeight: 500,
              fontSize: "1rem",
              letterSpacing: "0.01em",
              boxShadow: "0 8px 40px rgba(184,149,106,0.4)",
            }}
            aria-label="احجز عبر واتساب"
          >
            <MessageCircle size={20} className="group-hover:rotate-12 transition-transform" />
            احجز عبر واتساب
          </a>

          <a
            href="tel:+962788277441"
            className="group flex items-center justify-center gap-3 px-10 py-5 rounded-full transition-all duration-300 hover:bg-white/10"
            style={{
              color: "var(--color-cream)",
              border: "1px solid rgba(247,243,237,0.25)",
              fontFamily: "var(--font-ibm)",
              fontWeight: 500,
              fontSize: "1rem",
              letterSpacing: "0.01em",
            }}
            aria-label="اتصل بنا"
          >
            <Phone size={20} />
            اتصل الآن
          </a>
        </motion.div>

        {/* Contact info row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7 }}
          className="mt-10 flex flex-wrap justify-center gap-6 text-sm"
        >
          {[
            { label: "عيادة ١", value: "+962 77 722 0800" },
            { label: "عيادة ٢", value: "+962 79 633 5446" },
            { label: "خط ثابت", value: "+962 6 533 5446" },
          ].map((c) => (
            <a
              key={c.value}
              href={`tel:${c.value.replace(/\s/g, "")}`}
              className="flex flex-col items-center gap-0.5 opacity-60 hover:opacity-100 transition-opacity"
            >
              <span
                style={{ color: "var(--color-gold)", fontFamily: "var(--font-ibm)", fontWeight: 400, fontSize: "0.9rem" }}
              >
                {c.label}
              </span>
              <span
                dir="ltr"
                className="font-medium"
                style={{ color: "var(--color-cream)", fontFamily: "var(--font-inter)" }}
              >
                {c.value}
              </span>
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
