"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { Brain, Heart, RefreshCcw, Shield, Baby, Users, ArrowLeft } from "lucide-react";

const services = [
  {
    icon: Brain,
    title: "الاكتئاب وعلاجه",
    subtitle: "Depression Treatment",
    desc: "تشخيص وعلاج شامل لجميع أشكال الاكتئاب باستخدام أحدث المناهج العلاجية.",
  },
  {
    icon: Shield,
    title: "اضطرابات القلق",
    subtitle: "Anxiety Disorders",
    desc: "تقييم دقيق وخطة علاجية متكاملة للتغلب على القلق واستعادة السكينة الداخلية.",
  },
  {
    icon: RefreshCcw,
    title: "الوسواس القهري",
    subtitle: "OCD",
    desc: "علاج متخصص يجمع بين الأدوية والعلاج المعرفي السلوكي لتحقيق نتائج فعّالة.",
  },
  {
    icon: Heart,
    title: "علاج الإدمان",
    subtitle: "Addiction Therapy",
    desc: "برامج علاجية متكاملة لمساعدة المريض على التعافي واستعادة حياته الطبيعية.",
  },
  {
    icon: Baby,
    title: "اكتئاب ما بعد الولادة",
    subtitle: "Postpartum Depression",
    desc: "رعاية نفسية متخصصة للأمهات في مرحلة ما بعد الولادة مع دعم مخصص للعائلة.",
  },
  {
    icon: Users,
    title: "الاستشارات الأسرية",
    subtitle: "Family Counseling",
    desc: "جلسات إرشادية متخصصة لتعزيز التواصل الأسري وحل النزاعات ببناء أكثر صحة.",
  },
];

export default function Services() {
  const headerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(headerRef, { once: true, margin: "-80px" });

  return (
    <section
      className="section-pad relative overflow-hidden"
      style={{ backgroundColor: "var(--color-mist)" }}
      aria-label="خدماتنا"
    >
      {/* Decorative background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 90% 10%, rgba(184,149,106,0.08) 0%, transparent 50%), radial-gradient(circle at 10% 90%, rgba(58,74,74,0.05) 0%, transparent 50%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div ref={headerRef} className="mb-14 max-w-xl">
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-5"
          >
            <div className="h-px w-8" style={{ backgroundColor: "var(--color-gold)" }} />
            <span
              className="text-xs tracking-[0.18em] uppercase"
              style={{ color: "var(--color-gold)", fontFamily: "var(--font-inter)" }}
            >
              Our Expertise
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
            className="mb-4"
            style={{ color: "var(--color-sage)", fontFamily: "var(--font-tajawal)", fontWeight: 800, fontSize: "clamp(1.5rem, 3vw, 2.2rem)", letterSpacing: "-0.01em", lineHeight: 1.15 }}
          >
            مجالات التخصص
            <br />
            <span style={{ color: "var(--color-gold)" }}>والعلاج</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="opacity-70"
            style={{ color: "var(--color-charcoal)", fontFamily: "var(--font-ibm)", fontWeight: 400, fontSize: "1rem", lineHeight: 1.7 }}
          >
            نقدم طيفاً شاملاً من الخدمات النفسية بأعلى معايير الرعاية والجودة.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map(({ icon: Icon, title, subtitle, desc }, i) => (
            <ServiceCard
              key={title}
              Icon={Icon}
              title={title}
              subtitle={subtitle}
              desc={desc}
              index={i}
              parentInView={isInView}
            />
          ))}
        </div>

        {/* Treatment methodology image — contain so full poster is visible */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.9, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="mt-12 flex justify-center"
        >
          <div
            className="relative w-full max-w-lg rounded-2xl overflow-hidden"
            style={{ border: "1px solid rgba(184,149,106,0.25)", backgroundColor: "var(--color-mist)" }}
          >
            <Image
              src="/images/dr-walid-treatment-poster.jpg"
              alt="منهجية العلاج في عيادة الدكتور وليد سرحان - الخطوات الأربع"
              width={600}
              height={600}
              className="w-full h-auto"
              style={{ display: "block" }}
              sizes="(max-width: 768px) 100vw, 600px"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ServiceCard({
  Icon,
  title,
  subtitle,
  desc,
  index,
  parentInView,
}: {
  Icon: React.ElementType;
  title: string;
  subtitle: string;
  desc: string;
  index: number;
  parentInView: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={parentInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        delay: 0.3 + index * 0.1,
        duration: 0.7,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className="card-lift group relative rounded-2xl p-7 overflow-hidden"
      style={{
        backgroundColor: "white",
        border: "1px solid rgba(184,149,106,0.12)",
      }}
    >
      {/* Hover background */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background:
            "linear-gradient(135deg, rgba(58,74,74,0.03) 0%, rgba(184,149,106,0.05) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Icon */}
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-all duration-400 group-hover:scale-110 group-hover:rotate-3"
        style={{
          backgroundColor: "rgba(58,74,74,0.06)",
        }}
      >
        <Icon
          size={22}
          strokeWidth={1.5}
          style={{ color: "var(--color-sage)" }}
          className="transition-colors duration-300 group-hover:text-gold"
        />
      </div>

      {/* Content */}
      <h3
        className="mb-1"
        style={{ color: "var(--color-sage)", fontFamily: "var(--font-tajawal)", fontWeight: 700, fontSize: "1.3rem", lineHeight: 1.2 }}
      >
        {title}
      </h3>
      <p
        className="text-xs mb-4"
        style={{
          color: "var(--color-gold)",
          fontFamily: "var(--font-inter)",
          letterSpacing: "0.08em",
        }}
      >
        {subtitle}
      </p>
      <p
        className="mb-6 opacity-70"
        style={{ color: "var(--color-charcoal)", fontFamily: "var(--font-ibm)", fontWeight: 400, fontSize: "1rem", lineHeight: 1.7 }}
      >
        {desc}
      </p>

      <a
        href="/services"
        className="inline-flex items-center gap-1.5 transition-all duration-300 group-hover:gap-2.5"
        style={{ color: "var(--color-sage)", fontFamily: "var(--font-ibm)", fontWeight: 500, fontSize: "0.9rem", letterSpacing: "0.01em" }}
      >
        تفاصيل
        <ArrowLeft size={14} aria-hidden="true" />
      </a>

      {/* Gold corner accent */}
      <div
        className="absolute bottom-0 left-0 w-px h-0 group-hover:h-12 transition-all duration-500"
        style={{ backgroundColor: "var(--color-gold)" }}
        aria-hidden="true"
      />
    </motion.div>
  );
}
