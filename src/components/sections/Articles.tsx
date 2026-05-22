"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Clock, ArrowLeft } from "lucide-react";

const articles = [
  {
    category: "الاكتئاب",
    title: "ما هو الاكتئاب؟",
    excerpt:
      "الاكتئاب اضطراب نفسي شائع يؤثر على المشاعر والتفكير والسلوك. تعرّف على أعراضه وأسبابه وطرق علاجه الحديثة.",
    readTime: "6 دقائق",
    slug: "what-is-depression",
    color: "#3A4A4A",
    image: "/images/dr-walid-podium-conference.jpg",
  },
  {
    category: "صحة الأم",
    title: "اكتئاب ما بعد الولادة",
    excerpt:
      "كيف تميّزين بين الكآبة العادية بعد الولادة والاكتئاب الحقيقي؟ دليل شامل للأمهات والعائلات.",
    readTime: "8 دقائق",
    slug: "postpartum-depression",
    color: "#5A4A3A",
    image: "/images/dr-walid-uha-conference.jpg",
  },
  {
    category: "الصحة النفسية",
    title: "أهمية الصحة النفسية",
    excerpt:
      "لماذا يجب أن نُعلي من شأن صحتنا النفسية بالقدر ذاته الذي نهتم فيه بصحتنا الجسدية؟ رأي الخبراء.",
    readTime: "5 دقائق",
    slug: "mental-health-importance",
    color: "#4A5C5C",
    image: "/images/dr-walid-treatment-poster.jpg",
  },
];

export default function Articles() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="section-pad"
      style={{ backgroundColor: "var(--color-cream)" }}
      aria-label="المقالات والرؤى"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              className="flex items-center gap-3 mb-4"
            >
              <div className="h-px w-8" style={{ backgroundColor: "var(--color-gold)" }} />
              <span
                className="text-xs tracking-[0.18em] uppercase"
                style={{ color: "var(--color-gold)", fontFamily: "var(--font-inter)" }}
              >
                Insights & Articles
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
              className=""
              style={{ color: "var(--color-sage)", fontFamily: "var(--font-tajawal)", fontWeight: 800, fontSize: "clamp(1.5rem, 3vw, 2.2rem)", letterSpacing: "-0.01em", lineHeight: 1.15 }}
            >
              مقالات ومعرفة
              <br />
              <span style={{ color: "var(--color-gold)" }}>من خبرة 45 عاماً</span>
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
          >
            <Link
              href="/articles"
              className="group inline-flex items-center gap-2 transition-all"
              style={{ color: "var(--color-sage)", fontFamily: "var(--font-ibm)", fontWeight: 500, fontSize: "0.9rem", letterSpacing: "0.01em" }}
            >
              جميع المقالات
              <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        {/* Articles grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map(({ category, title, excerpt, readTime, slug, color, image }, i) => (
            <motion.article
              key={slug}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                delay: 0.2 + i * 0.12,
                duration: 0.8,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              className="card-lift group relative rounded-2xl overflow-hidden"
              style={{
                backgroundColor: "white",
                border: "1px solid rgba(184,149,106,0.1)",
              }}
            >
              {/* Image header */}
              <div className="h-44 relative overflow-hidden">
                <Image
                  src={image}
                  alt={title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: `linear-gradient(to top, ${color}E6 0%, ${color}55 60%, transparent 100%)` }}
                />
                <span
                  className="absolute bottom-4 right-4 inline-block px-3 py-1 rounded-full text-xs font-semibold"
                  style={{
                    backgroundColor: "rgba(255,255,255,0.18)",
                    color: "white",
                    fontFamily: "var(--font-tajawal)",
                    backdropFilter: "blur(8px)",
                    border: "1px solid rgba(255,255,255,0.2)",
                  }}
                >
                  {category}
                </span>
              </div>

              <div className="p-6">
                <h3
                  className="mb-3 group-hover:text-gold transition-colors"
                  style={{ color: "var(--color-sage)", fontFamily: "var(--font-tajawal)", fontWeight: 700, fontSize: "1.3rem", lineHeight: 1.2 }}
                >
                  {title}
                </h3>
                <p
                  className="opacity-70 mb-5"
                  style={{ color: "var(--color-charcoal)", fontFamily: "var(--font-ibm)", fontWeight: 400, fontSize: "1rem", lineHeight: 1.7 }}
                >
                  {excerpt}
                </p>

                <div className="flex items-center justify-between">
                  <div
                    className="flex items-center gap-1.5 opacity-50"
                    style={{ color: "var(--color-charcoal)", fontFamily: "var(--font-ibm)", fontWeight: 400, fontSize: "0.9rem", letterSpacing: "0.01em" }}
                  >
                    <Clock size={12} aria-hidden="true" />
                    {readTime}
                  </div>
                  <Link
                    href={`/articles/${slug}`}
                    className="transition-colors hover:opacity-80"
                    style={{ color: "var(--color-sage)", fontFamily: "var(--font-ibm)", fontWeight: 500, fontSize: "0.9rem", letterSpacing: "0.01em" }}
                    aria-label={`اقرأ مقال: ${title}`}
                  >
                    اقرأ المقال
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
