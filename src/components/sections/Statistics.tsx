"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";

interface StatItem {
  end: number;
  suffix: string;
  label: string;
  sublabel?: string;
}

const stats: StatItem[] = [
  { end: 45, suffix: "+", label: "سنة خبرة", sublabel: "في الطب النفسي" },
  { end: 10000, suffix: "+", label: "مريض تم علاجه", sublabel: "على مدار المسيرة" },
  { end: 3, suffix: "", label: "أعضاء فريق متخصص", sublabel: "في عيادتنا" },
  { end: 2, suffix: "", label: "زمالات دولية", sublabel: "UK & USA" },
];

function Counter({ end, suffix, isInView }: { end: number; suffix: string; isInView: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2200;
    const step = end / (duration / 16);

    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isInView, end]);

  const display = end >= 1000 ? count.toLocaleString("ar-JO") : count;

  return (
    <span>
      {display}
      {suffix}
    </span>
  );
}

export default function Statistics() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="relative py-24 overflow-hidden"
      style={{ backgroundColor: "var(--color-sage)" }}
      aria-label="إحصاءات"
    >
      {/* Background pattern */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 50%, rgba(184,149,106,0.12) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(184,149,106,0.08) 0%, transparent 50%)",
        }}
        aria-hidden="true"
      />

      {/* Neuron lines */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <line x1="0%" y1="0%" x2="100%" y2="100%" stroke="#B8956A" strokeWidth="0.8" />
        <line x1="100%" y1="0%" x2="0%" y2="100%" stroke="#B8956A" strokeWidth="0.8" />
        <circle cx="50%" cy="50%" r="200" stroke="#B8956A" strokeWidth="0.5" fill="none" />
        <circle cx="50%" cy="50%" r="350" stroke="#B8956A" strokeWidth="0.3" fill="none" />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12" style={{ backgroundColor: "rgba(184,149,106,0.5)" }} />
            <span
              className="text-xs tracking-[0.2em] uppercase"
              style={{ color: "var(--color-gold)", fontFamily: "var(--font-inter)" }}
            >
              By the Numbers
            </span>
            <div className="h-px w-12" style={{ backgroundColor: "rgba(184,149,106,0.5)" }} />
          </div>
          <h2
            className="text-white"
            style={{ fontFamily: "var(--font-tajawal)", fontWeight: 800, fontSize: "clamp(1.5rem, 3vw, 2.2rem)", letterSpacing: "-0.01em", lineHeight: 1.15 }}
          >
            أرقام تحكي قصة الكفاءة
          </h2>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-1">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                delay: 0.2 + i * 0.12,
                duration: 0.9,
                ease: [0.34, 1.56, 0.64, 1],
              }}
              className="relative flex flex-col items-center text-center px-6 py-10 group"
            >
              {/* Separator */}
              {i > 0 && (
                <div
                  className="absolute right-0 top-1/4 h-1/2 w-px hidden lg:block"
                  style={{ backgroundColor: "rgba(184,149,106,0.2)" }}
                  aria-hidden="true"
                />
              )}

              {/* Number */}
              <div
                className="text-5xl md:text-6xl lg:text-7xl font-black mb-3 leading-none text-gold-gradient"
                style={{
                  background: "linear-gradient(135deg, #B8956A, #D4A878)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  fontFamily: "var(--font-tajawal)",
                }}
                aria-label={`${stat.end}${stat.suffix} ${stat.label}`}
              >
                <Counter end={stat.end} suffix={stat.suffix} isInView={isInView} />
              </div>

              {/* Label */}
              <p
                className="text-white/90 mb-1"
                style={{ fontFamily: "var(--font-ibm)", fontWeight: 500, fontSize: "1rem" }}
              >
                {stat.label}
              </p>
              {stat.sublabel && (
                <p
                  className="opacity-50"
                  style={{ color: "var(--color-cream)", fontFamily: "var(--font-ibm)", fontWeight: 400, fontSize: "0.9rem", letterSpacing: "0.01em" }}
                >
                  {stat.sublabel}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
