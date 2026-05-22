"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { Award, BookOpen, Globe, GraduationCap, Calendar, MessageCircle } from "lucide-react";
import BookingCTA from "@/components/sections/BookingCTA";

const timeline = [
  {
    year: "1979",
    title: "التخرج من جامعة عين شمس",
    desc: "حصل على بكالوريوس الطب والجراحة من كلية الطب بجامعة عين شمس في القاهرة.",
  },
  {
    year: "1985",
    title: "الزمالة الملكية للأطباء النفسيين",
    desc: "حصل على زمالة الكلية الملكية للأطباء النفسيين في المملكة المتحدة — من أرفع الشهادات في الطب النفسي عالمياً.",
  },
  {
    year: "1991",
    title: "تأسيس مستشفى الرشيد",
    desc: "أسّس أول مستشفى متخصص للطب النفسي في الأردن، وهو مستشفى الرشيد، لتلبية احتياجات المرضى بمعايير عالية.",
  },
  {
    year: "2000",
    title: "رئاسة تحرير المجلة العربية للطب النفسي",
    desc: "تولّى رئاسة تحرير المجلة العربية للطب النفسي، مساهماً في نشر المعرفة النفسية في العالم العربي.",
  },
  {
    year: "2008",
    title: "الزمالة المتميزة الأمريكية",
    desc: "مُنح لقب الزميل الدولي المتميز من الرابطة الأمريكية للطب النفسي تقديراً لمساهماته العلمية.",
  },
  {
    year: "اليوم",
    title: "45+ عاماً من العطاء المستمر",
    desc: "يواصل الدكتور وليد مسيرته الاستثنائية في خدمة الصحة النفسية للأردنيين والعرب.",
  },
];

const credentials = [
  {
    icon: GraduationCap,
    title: "بكالوريوس الطب والجراحة",
    org: "جامعة عين شمس، القاهرة",
    year: "1979",
  },
  {
    icon: Award,
    title: "زميل الكلية الملكية للأطباء النفسيين",
    org: "Royal College of Psychiatrists, UK",
    year: "1985",
  },
  {
    icon: Globe,
    title: "زميل دولي متميز",
    org: "American Psychiatric Association",
    year: "2008",
  },
  {
    icon: BookOpen,
    title: "عضو فخري",
    org: "World Psychiatric Association",
    year: "مستمر",
  },
];

function SectionLabel({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <div className="h-px w-8" style={{ backgroundColor: "var(--color-gold)" }} />
      <span
        className="text-xs tracking-[0.18em] uppercase"
        style={{ color: "var(--color-gold)", fontFamily: "var(--font-inter)" }}
      >
        {text}
      </span>
    </div>
  );
}

export default function AboutPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const credsRef = useRef<HTMLDivElement>(null);
  const heroInView = useInView(heroRef, { once: true });
  const timelineInView = useInView(timelineRef, { once: true, margin: "-80px" });
  const credsInView = useInView(credsRef, { once: true, margin: "-80px" });

  return (
    <>
      {/* Hero */}
      <section
        ref={heroRef}
        className="relative pt-36 pb-20 overflow-hidden"
        style={{ backgroundColor: "var(--color-sage)" }}
        aria-label="عن الدكتور"
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at 30% 50%, rgba(184,149,106,0.15), transparent 60%)",
          }}
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <SectionLabel text="About the Doctor" />
            <h1
              className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-none mb-6"
              style={{ fontFamily: "var(--font-tajawal)" }}
            >
              مسيرة استثنائية
              <br />
              <span style={{ color: "var(--color-gold)" }}>في خدمة العقول</span>
            </h1>
            <p
              className="text-lg max-w-xl"
              style={{ color: "rgba(247,243,237,0.7)", fontFamily: "var(--font-ibm)", lineHeight: 1.9 }}
            >
              45 عاماً من الإخلاص للمهنة، والالتزام بأعلى معايير الرعاية النفسية للمريض العربي.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Bio Section */}
      <section className="section-pad" style={{ backgroundColor: "var(--color-cream)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Photo */}
            <div className="relative">
              <div
                className="w-full max-w-sm mx-auto rounded-2xl overflow-hidden relative"
                style={{ border: "1px solid rgba(184,149,106,0.25)", aspectRatio: "3/4" }}
              >
                <Image
                  src="/images/dr-walid-portrait.jpg"
                  alt="الدكتور وليد سرحان - مستشار أول في الطب النفسي"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 100vw, 400px"
                  priority
                />
                {/* Bottom gradient overlay */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{ background: "linear-gradient(to top, rgba(42,56,56,0.5) 0%, transparent 50%)" }}
                  aria-hidden="true"
                />
              </div>
              <div
                className="absolute -bottom-6 -left-6 w-36 h-36 rounded-2xl flex flex-col items-center justify-center shadow-2xl"
                style={{ backgroundColor: "var(--color-sage)" }}
              >
                <span
                  className="text-4xl font-black"
                  style={{ color: "var(--color-gold)", fontFamily: "var(--font-tajawal)" }}
                >
                  1954
                </span>
                <span
                  className="text-xs opacity-70 text-center"
                  style={{ color: "var(--color-cream)", fontFamily: "var(--font-tajawal)" }}
                >
                  مواليد عمّان
                </span>
              </div>
            </div>

            {/* Text */}
            <div>
              <SectionLabel text="Biography" />
              <h2
                className="text-4xl font-black mb-6"
                style={{ color: "var(--color-sage)", fontFamily: "var(--font-tajawal)" }}
              >
                من هو الدكتور وليد سرحان؟
              </h2>
              <div
                className="space-y-4 text-base leading-loose opacity-80"
                style={{ color: "var(--color-charcoal)", fontFamily: "var(--font-ibm)" }}
              >
                <p>
                  وُلد الدكتور وليد سرحان في عمّان بالأردن في العشرين من نوفمبر عام 1954. بدأ مسيرته العلمية بدراسة الطب في جامعة عين شمس بالقاهرة، حيث تخرّج بكالوريوس الطب والجراحة عام 1979.
                </p>
                <p>
                  أتمّ تخصّصه في الطب النفسي في المملكة المتحدة، وحصل على زمالة الكلية الملكية للأطباء النفسيين، إحدى أرفع الشهادات الطبية النفسية في العالم. ومنذ عودته إلى الأردن، كرّس حياته لبناء منظومة متكاملة للرعاية النفسية.
                </p>
                <p>
                  في عام 1991، أسّس مستشفى الرشيد، أول مستشفى متخصص للطب النفسي في الأردن، الذي أصبح مرجعاً علاجياً لآلاف المرضى من مختلف دول المنطقة. كما تولّى رئاسة تحرير المجلة العربية للطب النفسي، مساهماً في ترسيخ ثقافة الصحة النفسية في الوطن العربي.
                </p>
                <p>
                  يحمل لقب الزميل الدولي المتميز من الرابطة الأمريكية للطب النفسي، والعضو الفخري للرابطة العالمية للطب النفسي، تقديراً لمساهماته العلمية والإنسانية على الصعيد الدولي.
                </p>
              </div>

              <a
                href="https://wa.me/962788277441"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold transition-all duration-300 hover:scale-105"
                style={{
                  backgroundColor: "var(--color-gold)",
                  color: "white",
                  fontFamily: "var(--font-tajawal)",
                  boxShadow: "0 8px 32px rgba(184,149,106,0.3)",
                }}
              >
                <MessageCircle size={18} />
                احجز موعداً
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section
        ref={credsRef}
        className="section-pad"
        style={{ backgroundColor: "var(--color-mist)" }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="mb-10">
            <SectionLabel text="Credentials" />
            <h2
              className="text-4xl font-black"
              style={{ color: "var(--color-sage)", fontFamily: "var(--font-tajawal)" }}
            >
              المؤهلات والاعتمادات
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {credentials.map(({ icon: Icon, title, org, year }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 30 }}
                animate={credsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
                className="flex gap-5 p-6 rounded-2xl bg-white"
                style={{ border: "1px solid rgba(184,149,106,0.1)" }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: "rgba(58,74,74,0.06)" }}
                >
                  <Icon size={22} strokeWidth={1.5} style={{ color: "var(--color-sage)" }} />
                </div>
                <div>
                  <h3
                    className="font-bold mb-1"
                    style={{ color: "var(--color-sage)", fontFamily: "var(--font-tajawal)" }}
                  >
                    {title}
                  </h3>
                  <p
                    className="text-sm opacity-60 mb-1"
                    style={{ color: "var(--color-charcoal)", fontFamily: "var(--font-inter)" }}
                  >
                    {org}
                  </p>
                  <span
                    className="text-xs font-bold"
                    style={{ color: "var(--color-gold)", fontFamily: "var(--font-inter)" }}
                  >
                    {year}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section ref={timelineRef} className="section-pad" style={{ backgroundColor: "var(--color-cream)" }}>
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <div className="mb-12 text-center">
            <SectionLabel text="Career Timeline" />
            <h2
              className="text-4xl font-black"
              style={{ color: "var(--color-sage)", fontFamily: "var(--font-tajawal)" }}
            >
              محطات المسيرة المهنية
            </h2>
          </div>
          <div className="relative">
            {/* Vertical line */}
            <div
              className="absolute right-[19px] md:right-1/2 md:translate-x-px top-0 bottom-0 w-px"
              style={{ backgroundColor: "rgba(184,149,106,0.25)" }}
              aria-hidden="true"
            />

            <div className="space-y-10">
              {timeline.map(({ year, title, desc }, i) => (
                <motion.div
                  key={year}
                  initial={{ opacity: 0, x: i % 2 === 0 ? 40 : -40 }}
                  animate={timelineInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: i * 0.12, duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
                  className="relative flex items-start gap-5 md:gap-0"
                >
                  {/* Year bubble */}
                  <div
                    className="relative z-10 w-10 h-10 rounded-full flex items-center justify-center shrink-0 md:absolute md:right-1/2 md:translate-x-1/2"
                    style={{ backgroundColor: "var(--color-sage)", border: "2px solid var(--color-gold)" }}
                  >
                    <Calendar size={14} style={{ color: "var(--color-gold)" }} />
                  </div>

                  {/* Content */}
                  <div
                    className="flex-1 p-5 rounded-xl md:w-[45%] md:mr-auto"
                    style={{
                      backgroundColor: "white",
                      border: "1px solid rgba(184,149,106,0.1)",
                      marginRight: i % 2 === 0 ? undefined : "auto",
                    }}
                  >
                    <span
                      className="text-sm font-bold block mb-1"
                      style={{ color: "var(--color-gold)", fontFamily: "var(--font-inter)" }}
                    >
                      {year}
                    </span>
                    <h3
                      className="font-black text-lg mb-2"
                      style={{ color: "var(--color-sage)", fontFamily: "var(--font-tajawal)" }}
                    >
                      {title}
                    </h3>
                    <p
                      className="text-sm leading-relaxed opacity-70"
                      style={{ color: "var(--color-charcoal)", fontFamily: "var(--font-ibm)" }}
                    >
                      {desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Conference photos */}
      <section className="section-pad" style={{ backgroundColor: "var(--color-mist)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <SectionLabel text="Conference & Events" />
          <h2
            className="mb-8"
            style={{ color: "var(--color-sage)", fontFamily: "var(--font-tajawal)", fontWeight: 800, fontSize: "clamp(1.5rem, 3vw, 2.2rem)", letterSpacing: "-0.01em", lineHeight: 1.15 }}
          >
            حضور دولي وعربي
            <br />
            <span style={{ color: "var(--color-gold)" }}>في المؤتمرات العلمية</span>
          </h2>
          {/* King photo — full width, prominent */}
          <div
            className="relative rounded-2xl overflow-hidden mb-5"
            style={{ border: "1px solid rgba(184,149,106,0.25)" }}
          >
            <Image
              src="/images/dr-walid-with-king.jpg"
              alt="الدكتور وليد سرحان مع جلالة الملك عبدالله الثاني"
              width={1200}
              height={700}
              className="w-full h-auto"
              style={{ display: "block" }}
              sizes="(max-width: 768px) 100vw, 1200px"
            />
            <div
              className="absolute bottom-0 right-0 left-0 px-6 py-4"
              style={{ background: "linear-gradient(to top, rgba(42,56,56,0.9) 0%, transparent 100%)" }}
            >
              <p className="font-bold" style={{ color: "var(--color-gold)", fontFamily: "var(--font-tajawal)", fontSize: "1.1rem" }}>
                مع جلالة الملك عبدالله الثاني
              </p>
              <p className="text-xs mt-0.5" style={{ color: "rgba(247,243,237,0.7)", fontFamily: "var(--font-ibm)" }}>
                تقدير ملكي لمسيرة الدكتور وليد سرحان في الطب النفسي
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div
              className="relative rounded-2xl overflow-hidden"
              style={{ height: "300px", border: "1px solid rgba(184,149,106,0.2)" }}
            >
              <Image
                src="/images/dr-walid-uha-conference.jpg"
                alt="الدكتور وليد سرحان متحدثاً في فعالية جامعة UHA"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div
                className="absolute inset-0"
                style={{ background: "linear-gradient(to top, rgba(42,56,56,0.75) 0%, rgba(0,0,0,0.2) 60%, transparent 100%)" }}
                aria-hidden="true"
              />
              <p
                className="absolute bottom-5 right-5 text-sm font-medium"
                style={{ color: "var(--color-cream)", fontFamily: "var(--font-ibm)" }}
              >
                فعالية جامعة UHA
              </p>
            </div>
            <div
              className="relative rounded-2xl overflow-hidden"
              style={{ height: "300px", border: "1px solid rgba(184,149,106,0.2)" }}
            >
              <Image
                src="/images/dr-walid-podium-conference.jpg"
                alt="الدكتور وليد سرحان في مؤتمر الجمعية الأردنية للطب النفسي"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div
                className="absolute inset-0"
                style={{ background: "linear-gradient(to top, rgba(42,56,56,0.75) 0%, rgba(0,0,0,0.2) 60%, transparent 100%)" }}
                aria-hidden="true"
              />
              <p
                className="absolute bottom-5 right-5 text-sm font-medium"
                style={{ color: "var(--color-cream)", fontFamily: "var(--font-ibm)" }}
              >
                مؤتمر الجمعية الأردنية للطب النفسي
              </p>
            </div>
          </div>
        </div>
      </section>

      <BookingCTA />
    </>
  );
}
