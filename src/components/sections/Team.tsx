"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { MessageCircle, Award } from "lucide-react";

const team = [
  {
    name: "الدكتور وليد سرحان",
    nameEn: "Dr. Walid Sarhan",
    title: "مستشار أول في الطب النفسي",
    titleEn: "Senior Consultant in Psychiatry",
    bio: "يمتلك الدكتور وليد سرحان خبرةً تمتد لأكثر من 45 عاماً في ميدان الطب النفسي. أسّس مستشفى الرشيد — أول مستشفى متخصص للطب النفسي في الأردن — وترأّس تحرير المجلة العربية للطب النفسي. يُعدّ مرجعاً علمياً بارزاً في الوطن العربي.",
    photo: "/images/dr-walid-portrait.jpg",
    photoPosition: "center top",
    whatsapp: "962788277441",
    credentials: ["Royal College of Psychiatrists, UK", "APA Distinguished Fellow"],
    color: "#3A4A4A",
  },
  {
    name: "الدكتور عبدالله أبو دنون",
    nameEn: "Dr. Abdullah Abu Danoun",
    title: "أخصائي طب نفسي",
    titleEn: "Psychiatry Specialist",
    bio: "متخصص في تشخيص وعلاج الاضطرابات النفسية المختلفة بما فيها الاكتئاب والقلق والاضطراب الوجداني ثنائي القطب. يتميز بأسلوب علاجي يجمع بين الدعم الإنساني والمنهجية العلمية الدقيقة.",
    photo: "/images/team-photo-all-three.jpg",
    photoPosition: "82% center",
    whatsapp: "962777220800",
    credentials: ["أخصائي الطب النفسي", "الجمعية الأردنية للطب النفسي"],
    color: "#4A5C5C",
  },
  {
    name: "الدكتورة ألاء البشتاوي",
    nameEn: "Dr. Alaa Al-Bishtawi",
    title: "اختصاصية علم النفس السريري",
    titleEn: "Clinical Psychology Consultant",
    bio: "خبيرة في العلاج النفسي والإرشاد السلوكي المعرفي، تقدم دعماً نفسياً متكاملاً للأفراد والعائلات. تتميز بخبرتها في علاج الصدمات النفسية وتحقيق التوازن العاطفي عبر أساليب علاجية حديثة.",
    photo: "/images/team-photo-all-three.jpg",
    photoPosition: "12% center",
    whatsapp: "962796335446",
    credentials: ["دكتوراه علم النفس السريري", "خبير العلاج المعرفي السلوكي"],
    color: "#6B5B45",
  },
];

export default function Team() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="section-pad"
      style={{ backgroundColor: "var(--color-cream)" }}
      aria-label="فريق العمل"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 mb-4"
            >
              <div className="h-px w-8" style={{ backgroundColor: "var(--color-gold)" }} />
              <span className="text-xs tracking-[0.18em] uppercase" style={{ color: "var(--color-gold)", fontFamily: "var(--font-inter)" }}>
                Our Team
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 28 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
              className=""
              style={{ color: "var(--color-sage)", fontFamily: "var(--font-tajawal)", fontWeight: 800, fontSize: "clamp(1.5rem, 3vw, 2.2rem)", letterSpacing: "-0.01em", lineHeight: 1.15 }}
            >
              فريق متخصص
              <br />
              <span style={{ color: "var(--color-gold)" }}>في خدمتكم</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="text-sm max-w-xs text-right"
            style={{
              color: "rgba(26,26,26,0.55)",
              fontFamily: "var(--font-cormorant)",
              fontStyle: "italic",
              fontSize: "1.1rem",
            }}
          >
            A multidisciplinary team united by one purpose
          </motion.p>
        </div>

        {/* Group photo — full image, no crop */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex justify-center mb-10"
        >
          <div
            className="relative w-full max-w-2xl rounded-2xl overflow-hidden"
            style={{ border: "1px solid rgba(184,149,106,0.25)", backgroundColor: "var(--color-mist)" }}
          >
            <Image
              src="/images/team-photo-all-three.jpg"
              alt="فريق عيادة الدكتور وليد سرحان - الدكتور وليد سرحان والدكتور عبدالله أبو دنون والاختصاصية ألاء البشتاوي"
              width={800}
              height={600}
              className="w-full h-auto"
              style={{ display: "block" }}
              sizes="(max-width: 768px) 100vw, 800px"
            />
          </div>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {team.map(({ name, nameEn, title, titleEn, bio, photo, photoPosition, whatsapp, credentials, color }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 48 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.14, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
              className="card-lift group relative rounded-2xl overflow-hidden bg-white"
              style={{ border: "1px solid rgba(184,149,106,0.12)" }}
            >
              {/* Top color accent */}
              <div className="h-1 w-full" style={{ background: `linear-gradient(to right, ${color}, var(--color-gold))` }} />

              <div className="p-7">
                {/* Portrait */}
                <div className="relative w-24 h-24 mx-auto mb-5">
                  {/* Glow ring */}
                  <div
                    className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-110"
                    style={{ background: `radial-gradient(circle, ${color}30, transparent 70%)` }}
                    aria-hidden="true"
                  />
                  <div
                    className="w-24 h-24 rounded-full overflow-hidden relative group-hover:scale-105 transition-transform duration-400"
                    style={{ border: `2px solid ${color}30` }}
                  >
                    <Image
                      src={photo}
                      alt={`صورة ${name}`}
                      fill
                      className="object-cover"
                      sizes="96px"
                      style={{ objectPosition: photoPosition }}
                    />
                  </div>
                </div>

                {/* Name & title */}
                <div className="text-center mb-4">
                  <h3 className="mb-0.5" style={{ color: "var(--color-sage)", fontFamily: "var(--font-tajawal)", fontWeight: 700, fontSize: "1.3rem", lineHeight: 1.2 }}>
                    {name}
                  </h3>
                  <p className="mb-1" style={{ color: "var(--color-gold)", fontFamily: "var(--font-cormorant)", fontStyle: "italic", fontWeight: 500, fontSize: "1.1rem", letterSpacing: "0.03em" }}>
                    {titleEn}
                  </p>
                  <span
                    className="inline-block px-3 py-1 rounded-full text-xs font-medium"
                    style={{ backgroundColor: `${color}0D`, color: color, fontFamily: "var(--font-tajawal)" }}
                  >
                    {title}
                  </span>
                </div>

                {/* Bio */}
                <p className="opacity-70 text-center mb-5" style={{ color: "var(--color-charcoal)", fontFamily: "var(--font-ibm)", fontWeight: 400, fontSize: "1rem", lineHeight: 1.7 }}>
                  {bio}
                </p>

                {/* Credentials */}
                <div className="flex flex-wrap justify-center gap-1.5 mb-5">
                  {credentials.map((c) => (
                    <span key={c} className="flex items-center gap-1 px-2 py-1 rounded-full" style={{ backgroundColor: "var(--color-mist)", color: "var(--color-sage)", fontFamily: "var(--font-ibm)", fontWeight: 400, fontSize: "0.9rem" }}>
                      <Award size={10} aria-hidden="true" />
                      {c}
                    </span>
                  ))}
                </div>

                {/* WhatsApp CTA */}
                <a
                  href={`https://wa.me/${whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-bold transition-all duration-300 hover:scale-[1.02]"
                  style={{
                    backgroundColor: "rgba(37,211,102,0.1)",
                    color: "#1a9e51",
                    border: "1px solid rgba(37,211,102,0.2)",
                    fontFamily: "var(--font-ibm)",
                    fontWeight: 500,
                    fontSize: "1rem",
                    letterSpacing: "0.01em",
                  }}
                  aria-label={`تواصل مع ${name} عبر واتساب`}
                >
                  <MessageCircle size={15} aria-hidden="true" />
                  تواصل عبر واتساب
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
