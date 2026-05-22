"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Brain, Heart, RefreshCcw, Shield, Baby, Users, ChevronDown, MessageCircle } from "lucide-react";
import BookingCTA from "@/components/sections/BookingCTA";

const services = [
  {
    icon: Brain,
    title: "الاكتئاب وعلاجه",
    subtitle: "Depression Treatment",
    desc: "الاكتئاب من أكثر الاضطرابات النفسية شيوعاً، وله أشكال متعددة تتفاوت في شدتها. نقدم تقييماً شاملاً وخطة علاجية متكاملة تجمع بين العلاج الدوائي والنفسي.",
    expect: [
      "جلسة تقييم شاملة تستمر 60-90 دقيقة",
      "خطة علاجية مخصصة لكل مريض",
      "متابعة دورية ومستمرة",
      "دعم للعائلة والمحيطين بالمريض",
    ],
    faqs: [
      { q: "كم يستغرق العلاج؟", a: "يختلف الوقت من شخص لآخر، لكن عادةً تبدأ التحسينات تظهر خلال 4-6 أسابيع من العلاج." },
      { q: "هل يستلزم الاكتئاب دواءً؟", a: "ليس بالضرورة. بعض الحالات تستجيب جيداً للعلاج النفسي وحده، بينما قد يحتاج البعض الآخر لدمج العلاجين." },
    ],
    color: "#3A4A4A",
  },
  {
    icon: Shield,
    title: "اضطرابات القلق",
    subtitle: "Anxiety Disorders",
    desc: "القلق استجابة طبيعية للضغوط، لكنه حين يصبح مزمناً ومعيقاً للحياة اليومية يحتاج لتدخل متخصص. نتعامل مع جميع أشكال القلق بأساليب علاجية مثبتة.",
    expect: [
      "تشخيص دقيق لنوع القلق",
      "تقنيات الاسترخاء وإدارة التوتر",
      "العلاج المعرفي السلوكي (CBT)",
      "دعم دوائي عند الحاجة",
    ],
    faqs: [
      { q: "ما الفرق بين القلق الطبيعي والمرضي؟", a: "القلق المرضي يؤثر على وظائفك اليومية ويستمر لأكثر من 6 أشهر دون سبب واضح." },
      { q: "هل العلاج المعرفي السلوكي فعّال للقلق؟", a: "نعم، CBT من أكثر العلاجات فاعليةً للقلق وله أدلة علمية قوية." },
    ],
    color: "#4A5C5C",
  },
  {
    icon: RefreshCcw,
    title: "الوسواس القهري",
    subtitle: "OCD Treatment",
    desc: "الوسواس القهري اضطراب معقد يمكن علاجه بفاعلية عالية. نستخدم أحدث البروتوكولات العلاجية المعتمدة دولياً لمساعدة المريض على استعادة السيطرة على حياته.",
    expect: [
      "تقييم تفصيلي لنمط الوساوس",
      "العلاج بالتعرض ومنع الاستجابة (ERP)",
      "الدعم الدوائي المناسب",
      "برنامج متابعة طويل الأمد",
    ],
    faqs: [
      { q: "هل يُشفى الوسواس القهري تماماً؟", a: "كثير من المرضى يحققون تحسناً ملحوظاً جداً يمكّنهم من حياة طبيعية، وإن كان البعض قد يحتاج صيانة دورية." },
    ],
    color: "#5A4A3A",
  },
  {
    icon: Heart,
    title: "علاج الإدمان",
    subtitle: "Addiction Therapy",
    desc: "الإدمان مرض يمكن التغلب عليه بالدعم المناسب. نقدم برامج علاج شاملة تعتمد على أفضل الممارسات العالمية لمساعدة المريض وعائلته على التعافي.",
    expect: [
      "تقييم شامل لحالة الإدمان",
      "خطة إشراف طبي دوائي",
      "جلسات دعم نفسي فردية وجماعية",
      "دعم خاص للعائلة",
    ],
    faqs: [
      { q: "هل يمكن علاج الإدمان بدون دخول مستشفى؟", a: "نعم، حسب شدة الحالة. كثير من حالات الإدمان تُعالج بشكل ناجح في العيادة الخارجية." },
    ],
    color: "#4A3A5C",
  },
  {
    icon: Baby,
    title: "اكتئاب ما بعد الولادة",
    subtitle: "Postpartum Depression",
    desc: "اكتئاب ما بعد الولادة حالة طبية حقيقية تحتاج لرعاية متخصصة. نقدم رعاية آمنة للأم وآمنة على الرضيع، مع الأخذ بعين الاعتبار كل تفاصيل هذه المرحلة الدقيقة.",
    expect: [
      "تقييم خاص بمرحلة ما بعد الولادة",
      "علاج آمن ومتوافق مع الرضاعة",
      "دعم الشريك والعائلة",
      "متابعة مكثفة في الأشهر الأولى",
    ],
    faqs: [
      { q: "متى يبدأ اكتئاب ما بعد الولادة؟", a: "يبدأ عادةً خلال الأسابيع الأولى بعد الولادة، لكنه قد يظهر حتى سنة كاملة بعدها." },
      { q: "هل العلاج آمن مع الرضاعة الطبيعية؟", a: "نعم، هناك خيارات علاجية دوائية آمنة للأمهات المرضعات." },
    ],
    color: "#5C3A4A",
  },
  {
    icon: Users,
    title: "الاستشارات الأسرية",
    subtitle: "Family Counseling",
    desc: "الأسرة الصحية أساس المجتمع الصحي. نقدم استشارات أسرية متخصصة لتعزيز التواصل الإيجابي، وحل النزاعات، ودعم بناء علاقات أسرية أكثر سعادةً وتماسكاً.",
    expect: [
      "جلسات مشتركة للأسرة أو للأزواج",
      "تقييم ديناميكيات الأسرة",
      "أدوات عملية للتواصل",
      "خطط واضحة وقابلة للتطبيق",
    ],
    faqs: [
      { q: "هل يجب أن تحضر الأسرة بأكملها؟", a: "ليس بالضرورة دائماً. نبدأ بتقييم الوضع ونحدد من يجب حضوره بناءً على طبيعة المشكلة." },
    ],
    color: "#3A4A5C",
  },
];

function FAQ({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b" style={{ borderColor: "rgba(58,74,74,0.08)" }}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-4 text-right gap-4"
        aria-expanded={open}
      >
        <span className="font-semibold text-sm" style={{ color: "var(--color-sage)", fontFamily: "var(--font-tajawal)" }}>
          {q}
        </span>
        <ChevronDown
          size={16}
          className="shrink-0 transition-transform duration-300"
          style={{ color: "var(--color-gold)", transform: open ? "rotate(180deg)" : "rotate(0)" }}
          aria-hidden="true"
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-4 text-sm leading-relaxed opacity-70" style={{ color: "var(--color-charcoal)", fontFamily: "var(--font-ibm)" }}>
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ServicesPage() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true });

  return (
    <>
      {/* Header */}
      <section
        ref={headerRef}
        className="relative pt-36 pb-20"
        style={{ backgroundColor: "var(--color-sage)" }}
        aria-label="الخدمات"
      >
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "radial-gradient(ellipse at 60% 50%, rgba(184,149,106,0.15), transparent 60%)" }} aria-hidden="true" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8" style={{ backgroundColor: "var(--color-gold)" }} />
              <span className="text-xs tracking-[0.18em] uppercase" style={{ color: "var(--color-gold)", fontFamily: "var(--font-inter)" }}>Services</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-white mb-4" style={{ fontFamily: "var(--font-tajawal)" }}>
              خدماتنا العلاجية
            </h1>
            <p className="text-lg max-w-xl" style={{ color: "rgba(247,243,237,0.7)", fontFamily: "var(--font-ibm)" }}>
              طيف شامل من خدمات الطب النفسي وعلم النفس، بأعلى معايير الجودة والرعاية.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Detail */}
      <section className="section-pad" style={{ backgroundColor: "var(--color-cream)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-16">
          {services.map(({ icon: Icon, title, subtitle, desc, expect, faqs, color }, i) => {
            return (
              <ServiceDetail
                key={title}
                Icon={Icon}
                title={title}
                subtitle={subtitle}
                desc={desc}
                expect={expect}
                faqs={faqs}
                color={color}
                index={i}
              />
            );
          })}
        </div>
      </section>

      <BookingCTA />
    </>
  );
}

function ServiceDetail({
  Icon, title, subtitle, desc, expect, faqs, color, index,
}: {
  Icon: React.ElementType; title: string; subtitle: string; desc: string;
  expect: string[]; faqs: { q: string; a: string }[]; color: string; index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.05, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
      className="rounded-2xl overflow-hidden"
      style={{ backgroundColor: "white", border: "1px solid rgba(184,149,106,0.1)" }}
    >
      <div className="h-1" style={{ background: `linear-gradient(to right, ${color}, var(--color-gold))` }} />
      <div className="p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left */}
        <div>
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5" style={{ backgroundColor: `${color}10` }}>
            <Icon size={26} strokeWidth={1.5} style={{ color: color }} />
          </div>
          <h2 className="text-2xl font-black mb-1" style={{ color: "var(--color-sage)", fontFamily: "var(--font-tajawal)" }}>
            {title}
          </h2>
          <p className="text-xs mb-4" style={{ color: "var(--color-gold)", fontFamily: "var(--font-inter)" }}>{subtitle}</p>
          <p className="text-sm leading-relaxed opacity-70 mb-6" style={{ color: "var(--color-charcoal)", fontFamily: "var(--font-ibm)" }}>
            {desc}
          </p>
          <a
            href="https://wa.me/962788277441"
            target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold transition-all hover:scale-105"
            style={{ backgroundColor: "var(--color-gold)", color: "white", fontFamily: "var(--font-tajawal)" }}
          >
            <MessageCircle size={15} /> احجز استشارة
          </a>
        </div>

        {/* What to expect */}
        <div>
          <h3 className="font-bold text-sm mb-4 uppercase tracking-wider opacity-50" style={{ fontFamily: "var(--font-inter)", color: "var(--color-charcoal)" }}>
            ماذا تتوقع؟
          </h3>
          <ul className="space-y-3">
            {expect.map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-sm" style={{ fontFamily: "var(--font-tajawal)", color: "var(--color-charcoal)" }}>
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: "var(--color-gold)" }} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* FAQs */}
        <div>
          <h3 className="font-bold text-sm mb-4 uppercase tracking-wider opacity-50" style={{ fontFamily: "var(--font-inter)", color: "var(--color-charcoal)" }}>
            أسئلة شائعة
          </h3>
          <div>
            {faqs.map((faq) => (
              <FAQ key={faq.q} q={faq.q} a={faq.a} />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
