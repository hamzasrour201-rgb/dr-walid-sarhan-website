"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Award, BookOpen, Globe } from "lucide-react";

const highlights = [
  { icon: Award, text: "زميل الكلية الملكية للأطباء النفسيين" },
  { icon: Globe, text: "زميل متميز من الرابطة الأمريكية" },
  { icon: BookOpen, text: "رئيس تحرير المجلة العربية للطب النفسي" },
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="section-pad relative overflow-hidden"
      style={{ backgroundColor: "var(--color-cream)" }}
      aria-label="عن الدكتور وليد سرحان"
    >
      {/* Decorative blob */}
      <div
        className="absolute -top-32 -left-32 w-96 h-96 rounded-full pointer-events-none opacity-40"
        style={{
          background:
            "radial-gradient(circle, rgba(184,149,106,0.12), transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-center">

          {/* Image — 2/5 width */}
          <motion.div
            className="lg:col-span-2 relative"
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
          >
            {/* Portrait — real image */}
            <div
              className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden"
              style={{ border: "1px solid rgba(184,149,106,0.25)" }}
            >
              <Image
                src="/images/dr-walid-portrait.jpg"
                alt="الدكتور وليد سرحان - مستشار أول في الطب النفسي"
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 40vw"
                priority
              />
              {/* Bottom gradient */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: "linear-gradient(to top, rgba(42,56,56,0.55) 0%, transparent 55%)" }}
                aria-hidden="true"
              />
              {/* Accent corner */}
              <div
                className="absolute top-6 -right-3 w-6 h-20 rounded-full"
                style={{ backgroundColor: "var(--color-gold)", opacity: 0.6 }}
              />
            </div>

            {/* Experience badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="absolute -bottom-6 -left-6 w-32 h-32 rounded-2xl flex flex-col items-center justify-center shadow-2xl"
              style={{ backgroundColor: "var(--color-sage)" }}
            >
              <span
                className="text-4xl font-black leading-none"
                style={{ color: "var(--color-gold)", fontFamily: "var(--font-tajawal)" }}
              >
                +45
              </span>
              <span
                className="text-center mt-1 opacity-80"
                style={{ color: "var(--color-cream)", fontFamily: "var(--font-ibm)", fontWeight: 400, fontSize: "0.9rem" }}
              >
                سنة خبرة
              </span>
            </motion.div>
          </motion.div>

          {/* Text — 3/5 width */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
          >
            {/* Label */}
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-8" style={{ backgroundColor: "var(--color-gold)" }} />
              <span
                className="text-xs tracking-[0.18em] uppercase"
                style={{ color: "var(--color-gold)", fontFamily: "var(--font-inter)" }}
              >
                About the Doctor
              </span>
            </div>

            <h2
              className="mb-6"
              style={{ color: "var(--color-sage)", fontFamily: "var(--font-tajawal)", fontWeight: 800, fontSize: "clamp(1.5rem, 3vw, 2.2rem)", letterSpacing: "-0.01em", lineHeight: 1.15 }}
            >
              مسيرة علمية استثنائية
              <br />
              <span style={{ color: "var(--color-gold)" }}>في خدمة الصحة النفسية</span>
            </h2>

            <p
              className="mb-8"
              style={{ color: "var(--color-charcoal)", fontFamily: "var(--font-ibm)", fontWeight: 400, fontSize: "1rem", lineHeight: 1.7, opacity: 0.8 }}
            >
              الدكتور وليد سرحان طبيب نفسي أردني من طراز رفيع، يمتلك خبرة تمتد لأكثر من 45 عاماً في ميدان الصحة النفسية. حاصل على بكالوريوس الطب والجراحة من جامعة عين شمس بالقاهرة عام 1979، وزميل الكلية الملكية للأطباء النفسيين في المملكة المتحدة. أسّس مستشفى الرشيد — أول مستشفى متخصص للطب النفسي في الأردن — وترأّس تحرير المجلة العربية للطب النفسي. يُعدّ من أبرز أصوات الطب النفسي في الوطن العربي وعضواً فخرياً في الرابطة العالمية للطب النفسي.
            </p>

            {/* Highlights */}
            <div className="space-y-3 mb-8">
              {highlights.map(({ icon: Icon, text }, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
                  className="flex items-center gap-3"
                >
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                    style={{ backgroundColor: "rgba(184,149,106,0.12)" }}
                  >
                    <Icon size={15} style={{ color: "var(--color-gold)" }} strokeWidth={1.5} />
                  </div>
                  <span
                    style={{ color: "var(--color-charcoal)", fontFamily: "var(--font-ibm)", fontWeight: 500, fontSize: "0.9rem", letterSpacing: "0.01em" }}
                  >
                    {text}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* King photo badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6, duration: 0.7 }}
              className="mb-8 rounded-xl overflow-hidden relative"
              style={{ border: "1px solid rgba(184,149,106,0.25)" }}
            >
              <Image
                src="/images/dr-walid-with-king.jpg"
                alt="الدكتور وليد سرحان مع جلالة الملك"
                width={600}
                height={360}
                className="w-full h-auto"
                style={{ display: "block" }}
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div
                className="absolute bottom-0 right-0 left-0 px-4 py-3"
                style={{ background: "linear-gradient(to top, rgba(42,56,56,0.9) 0%, transparent 100%)" }}
              >
                <p className="text-xs" style={{ color: "var(--color-gold)", fontFamily: "var(--font-ibm)", fontWeight: 500 }}>
                  مع جلالة الملك عبدالله الثاني
                </p>
              </div>
            </motion.div>

            <Link
              href="/about"
              className="group inline-flex items-center gap-2 transition-all duration-300"
              style={{ color: "var(--color-sage)", fontFamily: "var(--font-ibm)", fontWeight: 500, fontSize: "0.9rem", letterSpacing: "0.01em" }}
            >
              اقرأ المزيد عن المسيرة المهنية
              <ArrowLeft
                size={16}
                className="group-hover:-translate-x-1 transition-transform"
                aria-hidden="true"
              />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
