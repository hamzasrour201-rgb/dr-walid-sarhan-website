"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MessageCircle, Phone, Award } from "lucide-react";
import BookingCTA from "@/components/sections/BookingCTA";

const team = [
  {
    initials: "د.و",
    name: "د. وليد سرحان",
    nameEn: "Dr. Walid Sarhan",
    title: "مستشار أول في الطب النفسي",
    born: "20 نوفمبر 1954، عمّان",
    edu: "بكالوريوس طب وجراحة — جامعة عين شمس 1979",
    specializations: ["الاكتئاب", "اضطرابات القلق", "الوسواس القهري", "علاج الإدمان", "الاستشارات الأسرية"],
    languages: ["العربية", "الإنجليزية"],
    credentials: [
      "زميل الكلية الملكية للأطباء النفسيين (UK)",
      "زميل دولي متميز — الرابطة الأمريكية للطب النفسي",
      "عضو فخري — الرابطة العالمية للطب النفسي",
    ],
    whatsapp: "962788277441",
    phone: "+962 78 827 7441",
    color: "#3A4A4A",
  },
  {
    initials: "د.ع",
    name: "د. عبدالله أبو دانون",
    nameEn: "Dr. Abdullah Abu Danoun",
    title: "أخصائي طب نفسي",
    born: "عمّان، الأردن",
    edu: "تخصص الطب النفسي",
    specializations: ["اضطرابات القلق", "الاكتئاب", "الاضطراب الوجداني ثنائي القطب", "الفصام"],
    languages: ["العربية", "الإنجليزية"],
    credentials: ["متخصص في الطب النفسي", "عضو الجمعية الأردنية للطب النفسي"],
    whatsapp: "962777220800",
    phone: "+962 77 722 0800",
    color: "#4A5C5C",
  },
  {
    initials: "د.أ",
    name: "د. علاء البشتاوي",
    nameEn: "Dr. Alaa Al-Bishtawi",
    title: "مستشار علم النفس السريري",
    born: "الأردن",
    edu: "دكتوراه علم النفس السريري",
    specializations: ["العلاج المعرفي السلوكي", "الإرشاد النفسي", "علم النفس الأسري", "علاج الصدمات"],
    languages: ["العربية", "الإنجليزية"],
    credentials: ["دكتوراه في علم النفس السريري", "خبير العلاج المعرفي السلوكي"],
    whatsapp: "962796335446",
    phone: "+962 79 633 5446",
    color: "#5A4A3A",
  },
];

export default function TeamPage() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true });

  return (
    <>
      {/* Page Header */}
      <section
        ref={headerRef}
        className="relative pt-36 pb-20"
        style={{ backgroundColor: "var(--color-sage)" }}
        aria-label="فريق العمل"
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: "radial-gradient(ellipse at 70% 50%, rgba(184,149,106,0.12), transparent 60%)" }}
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8" style={{ backgroundColor: "var(--color-gold)" }} />
              <span className="text-xs tracking-[0.18em] uppercase" style={{ color: "var(--color-gold)", fontFamily: "var(--font-inter)" }}>
                Our Team
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-white mb-4" style={{ fontFamily: "var(--font-tajawal)" }}>
              فريقنا المتخصص
            </h1>
            <p className="text-lg max-w-xl" style={{ color: "rgba(247,243,237,0.7)", fontFamily: "var(--font-ibm)" }}>
              نخبة من المتخصصين في الطب النفسي وعلم النفس، يعملون معاً لتقديم أفضل رعاية ممكنة.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team Cards */}
      <section className="section-pad" style={{ backgroundColor: "var(--color-cream)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-10">
          {team.map(({ initials, name, nameEn, title, born, edu, specializations, languages, credentials, whatsapp, phone, color }, i) => (
            <TeamCard
              key={name}
              initials={initials}
              name={name}
              nameEn={nameEn}
              title={title}
              born={born}
              edu={edu}
              specializations={specializations}
              languages={languages}
              credentials={credentials}
              whatsapp={whatsapp}
              phone={phone}
              color={color}
              index={i}
            />
          ))}
        </div>
      </section>

      <BookingCTA />
    </>
  );
}

function TeamCard({
  initials, name, nameEn, title, born, edu, specializations,
  languages, credentials, whatsapp, phone, color, index,
}: {
  initials: string; name: string; nameEn: string; title: string;
  born: string; edu: string; specializations: string[];
  languages: string[]; credentials: string[];
  whatsapp: string; phone: string; color: string; index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
      className="rounded-2xl overflow-hidden"
      style={{ backgroundColor: "white", border: "1px solid rgba(184,149,106,0.12)" }}
    >
      <div className="h-1.5" style={{ background: `linear-gradient(to right, ${color}, var(--color-gold))` }} />
      <div className="p-8 grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Avatar & Basic */}
        <div className="flex flex-col items-center lg:items-start gap-4">
          <div
            className="w-24 h-24 rounded-full flex items-center justify-center text-3xl font-black"
            style={{
              backgroundColor: `${color}14`,
              border: `2px solid ${color}25`,
              color: color,
              fontFamily: "var(--font-tajawal)",
            }}
          >
            {initials}
          </div>
          <div className="text-center lg:text-right">
            <h2 className="text-2xl font-black" style={{ color: "var(--color-sage)", fontFamily: "var(--font-tajawal)" }}>
              {name}
            </h2>
            <p className="text-xs mb-2" style={{ color: "var(--color-gold)", fontFamily: "var(--font-inter)" }}>
              {nameEn}
            </p>
            <span
              className="inline-block px-3 py-1 rounded-full text-xs font-medium"
              style={{ backgroundColor: `${color}10`, color: color, fontFamily: "var(--font-tajawal)" }}
            >
              {title}
            </span>
          </div>
          {/* CTA */}
          <div className="flex flex-col gap-2 w-full">
            <a
              href={`https://wa.me/${whatsapp}`}
              target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold transition-all hover:scale-[1.02]"
              style={{ backgroundColor: "rgba(37,211,102,0.1)", color: "#1a9e51", fontFamily: "var(--font-tajawal)", border: "1px solid rgba(37,211,102,0.2)" }}
            >
              <MessageCircle size={14} /> واتساب
            </a>
            <a
              href={`tel:${phone}`}
              className="flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold transition-all hover:scale-[1.02]"
              style={{ backgroundColor: "rgba(58,74,74,0.06)", color: "var(--color-sage)", fontFamily: "var(--font-tajawal)", border: "1px solid rgba(58,74,74,0.1)" }}
            >
              <Phone size={14} /> اتصال
            </a>
          </div>
        </div>

        {/* Details — 3 columns */}
        <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Basic info */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider mb-3 opacity-50" style={{ fontFamily: "var(--font-inter)", color: "var(--color-charcoal)" }}>
              المعلومات
            </h3>
            <div className="space-y-2 text-sm" style={{ fontFamily: "var(--font-ibm)", color: "var(--color-charcoal)" }}>
              <p><span className="opacity-50">المواليد: </span>{born}</p>
              <p><span className="opacity-50">التعليم: </span>{edu}</p>
              <p><span className="opacity-50">اللغات: </span>{languages.join(" · ")}</p>
            </div>
          </div>

          {/* Specializations */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider mb-3 opacity-50" style={{ fontFamily: "var(--font-inter)", color: "var(--color-charcoal)" }}>
              التخصصات
            </h3>
            <div className="flex flex-wrap gap-2">
              {specializations.map((s) => (
                <span key={s} className="px-2.5 py-1 rounded-full text-xs font-medium" style={{ backgroundColor: "var(--color-mist)", color: "var(--color-sage)", fontFamily: "var(--font-tajawal)" }}>
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Credentials */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider mb-3 opacity-50" style={{ fontFamily: "var(--font-inter)", color: "var(--color-charcoal)" }}>
              المؤهلات
            </h3>
            <ul className="space-y-2">
              {credentials.map((c) => (
                <li key={c} className="flex items-start gap-2 text-sm" style={{ fontFamily: "var(--font-tajawal)", color: "var(--color-charcoal)" }}>
                  <Award size={14} className="shrink-0 mt-0.5" style={{ color: "var(--color-gold)" }} />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
