"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    text: "بعد سنوات من المعاناة، وجدت في عيادة الدكتور وليد بيئة آمنة ومهنية ساعدتني على استعادة حياتي.",
    author: "أ. م.",
    age: "42 عاماً",
    rating: 5,
  },
  {
    text: "الاحترافية والإنسانية تجتمعان في هذا المكان. الدكتور وليد ليس طبيباً فحسب، بل مستشار حياة.",
    author: "س. ع.",
    age: "28 عاماً",
    rating: 5,
  },
  {
    text: "لم أتخيل أن العلاج النفسي يمكن أن يكون بهذا الفرق. أشعر أنني وُلدت من جديد بفضل التعامل الراقي.",
    author: "ر. ب.",
    age: "55 عاماً",
    rating: 5,
  },
  {
    text: "رحلتي مع الدكتور وليد غيّرت نظرتي للحياة. الدعم النفسي الذي تلقيته كان بالغ الأثر على مسيرتي.",
    author: "ن. خ.",
    age: "34 عاماً",
    rating: 5,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-1" aria-label={`تقييم ${count} من 5`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [paused]);

  return (
    <section
      ref={ref}
      className="section-pad relative overflow-hidden"
      style={{ backgroundColor: "var(--color-mist)" }}
      aria-label="آراء المرضى"
    >
      {/* Background decoration */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 50% 0%, rgba(184,149,106,0.08), transparent 60%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-center mb-14"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-10" style={{ backgroundColor: "var(--color-gold)" }} />
            <span
              className="text-xs tracking-[0.18em] uppercase"
              style={{ color: "var(--color-gold)", fontFamily: "var(--font-inter)" }}
            >
              Patient Voices
            </span>
            <div className="h-px w-10" style={{ backgroundColor: "var(--color-gold)" }} />
          </div>
          <h2
            className=""
            style={{ color: "var(--color-sage)", fontFamily: "var(--font-tajawal)", fontWeight: 800, fontSize: "clamp(1.5rem, 3vw, 2.2rem)", letterSpacing: "-0.01em", lineHeight: 1.15 }}
          >
            ما يقوله مرضانا
          </h2>
        </motion.div>

        {/* Testimonial display */}
        <div
          className="max-w-3xl mx-auto"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Main testimonial */}
          <div className="relative min-h-[260px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -20, filter: "blur(4px)" }}
                transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                className="w-full text-center px-4 md:px-12"
              >
                {/* Large quote mark */}
                <div className="flex justify-center mb-6">
                  <Quote
                    size={40}
                    style={{ color: "var(--color-gold)", opacity: 0.4 }}
                    aria-hidden="true"
                  />
                </div>

                <blockquote>
                  <p
                    className="mb-8"
                    style={{
                      color: "var(--color-sage)",
                      fontFamily: "var(--font-ibm)",
                      fontWeight: 400,
                      fontSize: "1.2rem",
                      lineHeight: 1.7,
                    }}
                  >
                    &quot;{testimonials[active].text}&quot;
                  </p>

                  <footer className="flex flex-col items-center gap-2">
                    <Stars count={testimonials[active].rating} />
                    <div className="flex items-center gap-2 mt-2">
                      <cite
                        className="not-italic"
                        style={{ color: "var(--color-sage)", fontFamily: "var(--font-ibm)", fontWeight: 500, fontSize: "0.9rem" }}
                      >
                        {testimonials[active].author}
                      </cite>
                      <span className="opacity-40" aria-hidden="true">•</span>
                      <span
                        className="opacity-60"
                        style={{ color: "var(--color-charcoal)", fontFamily: "var(--font-ibm)", fontWeight: 400, fontSize: "0.9rem" }}
                      >
                        {testimonials[active].age}
                      </span>
                    </div>
                  </footer>
                </blockquote>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8" role="tablist" aria-label="اختر الشهادة">
            {testimonials.map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === active}
                aria-label={`شهادة ${i + 1}`}
                onClick={() => setActive(i)}
                className="transition-all duration-400 rounded-full"
                style={{
                  width: i === active ? 28 : 8,
                  height: 8,
                  backgroundColor: i === active ? "var(--color-gold)" : "rgba(58,74,74,0.25)",
                }}
              />
            ))}
          </div>
        </div>

        {/* All testimonials grid (mobile hidden) */}
        <div className="hidden lg:grid grid-cols-4 gap-4 mt-14">
          {testimonials.map((t, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 + i * 0.1, duration: 0.6 }}
              onClick={() => setActive(i)}
              className="text-right p-4 rounded-xl transition-all duration-300 cursor-pointer"
              style={{
                backgroundColor: i === active ? "white" : "transparent",
                border: `1px solid ${i === active ? "rgba(184,149,106,0.25)" : "rgba(58,74,74,0.08)"}`,
                boxShadow: i === active ? "0 4px 20px rgba(0,0,0,0.06)" : "none",
              }}
              aria-label={`عرض شهادة ${t.author}`}
            >
              <Stars count={t.rating} />
              <p
                className="text-xs mt-2 mb-2 leading-relaxed opacity-70 line-clamp-3"
                style={{ color: "var(--color-charcoal)", fontFamily: "var(--font-ibm)" }}
              >
                {t.text}
              </p>
              <p
                className=""
                style={{ color: "var(--color-sage)", fontFamily: "var(--font-ibm)", fontWeight: 500, fontSize: "0.9rem" }}
              >
                {t.author} · {t.age}
              </p>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
