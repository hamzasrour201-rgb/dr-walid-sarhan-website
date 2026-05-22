"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { MessageCircle, Phone, Clock, MapPin, ChevronLeft, Check } from "lucide-react";

const services = [
  "الاكتئاب وعلاجه",
  "اضطرابات القلق",
  "الوسواس القهري",
  "علاج الإدمان",
  "اكتئاب ما بعد الولادة",
  "الاستشارات الأسرية",
  "استشارة عامة",
];

const times = [
  "9:00 ص", "10:00 ص", "11:00 ص", "12:00 م",
  "1:00 م", "2:00 م",
];

type FormData = {
  service: string;
  name: string;
  phone: string;
  age: string;
  date: string;
  time: string;
  notes: string;
};

const initialForm: FormData = {
  service: "",
  name: "",
  phone: "",
  age: "",
  date: "",
  time: "",
  notes: "",
};

export default function ContactPage() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true });
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormData>(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const update = (key: keyof FormData, val: string) => {
    setForm((prev) => ({ ...prev, [key]: val }));
  };

  const handleSubmit = () => {
    const msg = encodeURIComponent(
      `مرحباً، أرغب في حجز موعد:\n\nالخدمة: ${form.service}\nالاسم: ${form.name}\nالهاتف: ${form.phone}\nالعمر: ${form.age}\nالتاريخ: ${form.date}\nالوقت: ${form.time}\nملاحظات: ${form.notes}`
    );
    window.open(`https://wa.me/962788277441?text=${msg}`, "_blank");
    setSubmitted(true);
  };

  return (
    <>
      {/* Header */}
      <section
        ref={headerRef}
        className="relative pt-36 pb-20"
        style={{ backgroundColor: "var(--color-sage)" }}
        aria-label="احجز موعداً"
      >
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "radial-gradient(ellipse at 40% 50%, rgba(184,149,106,0.15), transparent 60%)" }} aria-hidden="true" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8" style={{ backgroundColor: "var(--color-gold)" }} />
              <span className="text-xs tracking-[0.18em] uppercase" style={{ color: "var(--color-gold)", fontFamily: "var(--font-inter)" }}>Contact & Booking</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-white mb-4" style={{ fontFamily: "var(--font-tajawal)" }}>
              احجز موعدك
            </h1>
            <p className="text-lg max-w-lg" style={{ color: "rgba(247,243,237,0.7)", fontFamily: "var(--font-ibm)" }}>
              خطوتك الأولى نحو السلام النفسي. سيتواصل معك فريقنا لتأكيد الموعد.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-pad" style={{ backgroundColor: "var(--color-cream)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

            {/* Booking Form — 2 cols */}
            <div className="lg:col-span-2">
              <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: "white", border: "1px solid rgba(184,149,106,0.12)" }}>
                <div className="h-1" style={{ background: "linear-gradient(to right, var(--color-sage), var(--color-gold))" }} />
                <div className="p-8">
                  {/* Step indicator */}
                  {!submitted && (
                    <div className="flex items-center gap-4 mb-8">
                      {[1, 2, 3].map((s) => (
                        <div key={s} className="flex items-center gap-2">
                          <div
                            className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300"
                            style={{
                              backgroundColor: step >= s ? "var(--color-sage)" : "rgba(58,74,74,0.08)",
                              color: step >= s ? "white" : "rgba(58,74,74,0.4)",
                            }}
                          >
                            {step > s ? <Check size={14} /> : s}
                          </div>
                          {s < 3 && (
                            <div
                              className="w-12 h-px"
                              style={{ backgroundColor: step > s ? "var(--color-gold)" : "rgba(58,74,74,0.12)" }}
                            />
                          )}
                        </div>
                      ))}
                      <span className="text-xs opacity-50 mr-2" style={{ fontFamily: "var(--font-tajawal)", color: "var(--color-charcoal)" }}>
                        خطوة {step} من 3
                      </span>
                    </div>
                  )}

                  <AnimatePresence mode="wait">
                    {submitted ? (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="py-12 text-center"
                      >
                        <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-5" style={{ backgroundColor: "rgba(37,211,102,0.1)" }}>
                          <Check size={36} style={{ color: "#1a9e51" }} />
                        </div>
                        <h2 className="text-2xl font-black mb-3" style={{ color: "var(--color-sage)", fontFamily: "var(--font-tajawal)" }}>
                          تم إرسال طلبك بنجاح!
                        </h2>
                        <p className="opacity-70 mb-6" style={{ fontFamily: "var(--font-ibm)", color: "var(--color-charcoal)" }}>
                          سيتواصل معك فريقنا عبر واتساب لتأكيد الموعد.
                        </p>
                        <button
                          onClick={() => { setSubmitted(false); setStep(1); setForm(initialForm); }}
                          className="px-6 py-3 rounded-full text-sm font-bold"
                          style={{ backgroundColor: "var(--color-sage)", color: "white", fontFamily: "var(--font-tajawal)" }}
                        >
                          حجز موعد آخر
                        </button>
                      </motion.div>
                    ) : step === 1 ? (
                      <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.35 }}>
                        <h2 className="text-xl font-black mb-6" style={{ color: "var(--color-sage)", fontFamily: "var(--font-tajawal)" }}>
                          اختر الخدمة المطلوبة
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                          {services.map((s) => (
                            <button
                              key={s}
                              onClick={() => update("service", s)}
                              className="p-4 rounded-xl text-right text-sm font-semibold transition-all duration-300"
                              style={{
                                backgroundColor: form.service === s ? "var(--color-sage)" : "rgba(58,74,74,0.04)",
                                color: form.service === s ? "white" : "var(--color-sage)",
                                border: `1px solid ${form.service === s ? "var(--color-sage)" : "rgba(58,74,74,0.1)"}`,
                                fontFamily: "var(--font-tajawal)",
                              }}
                            >
                              {s}
                            </button>
                          ))}
                        </div>
                        <button
                          onClick={() => form.service && setStep(2)}
                          disabled={!form.service}
                          className="flex items-center gap-2 px-8 py-4 rounded-full font-bold text-sm transition-all disabled:opacity-40 disabled:cursor-not-allowed hover:scale-105"
                          style={{ backgroundColor: "var(--color-gold)", color: "white", fontFamily: "var(--font-tajawal)" }}
                        >
                          التالي
                          <ChevronLeft size={16} aria-hidden="true" />
                        </button>
                      </motion.div>
                    ) : step === 2 ? (
                      <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.35 }}>
                        <h2 className="text-xl font-black mb-6" style={{ color: "var(--color-sage)", fontFamily: "var(--font-tajawal)" }}>
                          معلوماتك الشخصية
                        </h2>
                        <div className="space-y-4 mb-6">
                          {[
                            { label: "الاسم الكامل *", key: "name" as keyof FormData, type: "text", placeholder: "أدخل اسمك الكامل" },
                            { label: "رقم الهاتف *", key: "phone" as keyof FormData, type: "tel", placeholder: "+962 ..." },
                            { label: "العمر", key: "age" as keyof FormData, type: "number", placeholder: "عمرك بالسنوات" },
                          ].map(({ label, key, type, placeholder }) => (
                            <div key={key}>
                              <label className="block text-sm font-semibold mb-2" style={{ color: "var(--color-sage)", fontFamily: "var(--font-tajawal)" }}>
                                {label}
                              </label>
                              <input
                                type={type}
                                value={form[key]}
                                onChange={(e) => update(key, e.target.value)}
                                placeholder={placeholder}
                                className="w-full px-4 py-3 rounded-xl text-sm focus:outline-none transition-all"
                                style={{
                                  backgroundColor: "rgba(58,74,74,0.04)",
                                  border: "1px solid rgba(58,74,74,0.12)",
                                  color: "var(--color-charcoal)",
                                  fontFamily: "var(--font-ibm)",
                                }}
                              />
                            </div>
                          ))}
                        </div>
                        <div className="flex gap-3">
                          <button onClick={() => setStep(1)} className="px-6 py-3 rounded-full text-sm font-bold" style={{ backgroundColor: "rgba(58,74,74,0.06)", color: "var(--color-sage)", fontFamily: "var(--font-tajawal)" }}>
                            السابق
                          </button>
                          <button
                            onClick={() => form.name && form.phone && setStep(3)}
                            disabled={!form.name || !form.phone}
                            className="flex items-center gap-2 px-8 py-3 rounded-full text-sm font-bold transition-all disabled:opacity-40 hover:scale-105"
                            style={{ backgroundColor: "var(--color-gold)", color: "white", fontFamily: "var(--font-tajawal)" }}
                          >
                            التالي <ChevronLeft size={16} />
                          </button>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.35 }}>
                        <h2 className="text-xl font-black mb-6" style={{ color: "var(--color-sage)", fontFamily: "var(--font-tajawal)" }}>
                          اختر الموعد
                        </h2>
                        <div className="space-y-4 mb-4">
                          <div>
                            <label className="block text-sm font-semibold mb-2" style={{ color: "var(--color-sage)", fontFamily: "var(--font-tajawal)" }}>
                              التاريخ المفضل
                            </label>
                            <input
                              type="date"
                              value={form.date}
                              onChange={(e) => update("date", e.target.value)}
                              min={new Date().toISOString().split("T")[0]}
                              className="w-full px-4 py-3 rounded-xl text-sm focus:outline-none"
                              style={{ backgroundColor: "rgba(58,74,74,0.04)", border: "1px solid rgba(58,74,74,0.12)", color: "var(--color-charcoal)", fontFamily: "var(--font-ibm)" }}
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-semibold mb-2" style={{ color: "var(--color-sage)", fontFamily: "var(--font-tajawal)" }}>
                              الوقت المفضل
                            </label>
                            <div className="grid grid-cols-3 gap-2">
                              {times.map((t) => (
                                <button
                                  key={t}
                                  onClick={() => update("time", t)}
                                  className="py-2.5 rounded-xl text-sm font-medium transition-all"
                                  style={{
                                    backgroundColor: form.time === t ? "var(--color-sage)" : "rgba(58,74,74,0.04)",
                                    color: form.time === t ? "white" : "var(--color-sage)",
                                    border: `1px solid ${form.time === t ? "var(--color-sage)" : "rgba(58,74,74,0.1)"}`,
                                    fontFamily: "var(--font-tajawal)",
                                  }}
                                >
                                  {t}
                                </button>
                              ))}
                            </div>
                          </div>
                          <div>
                            <label className="block text-sm font-semibold mb-2" style={{ color: "var(--color-sage)", fontFamily: "var(--font-tajawal)" }}>
                              ملاحظات إضافية (اختياري)
                            </label>
                            <textarea
                              rows={3}
                              value={form.notes}
                              onChange={(e) => update("notes", e.target.value)}
                              placeholder="أي معلومات إضافية تريد مشاركتها..."
                              className="w-full px-4 py-3 rounded-xl text-sm focus:outline-none resize-none"
                              style={{ backgroundColor: "rgba(58,74,74,0.04)", border: "1px solid rgba(58,74,74,0.12)", color: "var(--color-charcoal)", fontFamily: "var(--font-ibm)" }}
                            />
                          </div>
                        </div>
                        <div className="flex gap-3">
                          <button onClick={() => setStep(2)} className="px-6 py-3 rounded-full text-sm font-bold" style={{ backgroundColor: "rgba(58,74,74,0.06)", color: "var(--color-sage)", fontFamily: "var(--font-tajawal)" }}>
                            السابق
                          </button>
                          <button
                            onClick={handleSubmit}
                            className="flex items-center gap-2 px-8 py-3 rounded-full text-sm font-bold transition-all hover:scale-105"
                            style={{ backgroundColor: "var(--color-gold)", color: "white", fontFamily: "var(--font-tajawal)", boxShadow: "0 8px 30px rgba(184,149,106,0.35)" }}
                          >
                            <MessageCircle size={16} /> إرسال عبر واتساب
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-5">
              {/* Hours */}
              <div className="rounded-2xl p-6" style={{ backgroundColor: "white", border: "1px solid rgba(184,149,106,0.1)" }}>
                <h3 className="font-black mb-4 flex items-center gap-2" style={{ color: "var(--color-sage)", fontFamily: "var(--font-tajawal)" }}>
                  <Clock size={16} style={{ color: "var(--color-gold)" }} />
                  ساعات العمل
                </h3>
                {[
                  { day: "الأحد — الأربعاء", time: "٩ صباحاً — ٣ مساءً" },
                  { day: "الخميس", time: "٩ صباحاً — ١ ظهراً" },
                  { day: "الجمعة", time: "مغلق" },
                ].map((h) => (
                  <div key={h.day} className="flex justify-between py-2.5 border-b last:border-0" style={{ borderColor: "rgba(58,74,74,0.07)" }}>
                    <span className="text-sm" style={{ color: "var(--color-charcoal)", fontFamily: "var(--font-tajawal)", opacity: 0.7 }}>{h.day}</span>
                    <span className="text-sm font-bold" style={{ color: h.time === "مغلق" ? "#ef4444" : "var(--color-sage)", fontFamily: "var(--font-tajawal)" }}>{h.time}</span>
                  </div>
                ))}
              </div>

              {/* Contact */}
              <div className="rounded-2xl p-6" style={{ backgroundColor: "var(--color-sage)" }}>
                <h3 className="font-black mb-4 text-white" style={{ fontFamily: "var(--font-tajawal)" }}>
                  تواصل مباشر
                </h3>
                <div className="space-y-3">
                  {[
                    { label: "واتساب", value: "+962 78 827 7441", href: "https://wa.me/962788277441", icon: MessageCircle, isWhatsApp: true },
                    { label: "عيادة ١", value: "+962 77 722 0800", href: "tel:+96277 7220800", icon: Phone, isWhatsApp: false },
                    { label: "عيادة ٢", value: "+962 79 633 5446", href: "tel:+962796335446", icon: Phone, isWhatsApp: false },
                    { label: "خط ثابت", value: "+962 6 533 5446", href: "tel:+96265335446", icon: Phone, isWhatsApp: false },
                  ].map(({ label, value, href, icon: Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith("https") ? "_blank" : undefined}
                      rel={href.startsWith("https") ? "noopener noreferrer" : undefined}
                      className="flex items-center gap-3 p-3 rounded-xl transition-all hover:scale-[1.02]"
                      style={{ backgroundColor: "rgba(255,255,255,0.08)", color: "white" }}
                    >
                      <Icon size={15} style={{ color: "var(--color-gold)" }} />
                      <div>
                        <p className="text-xs opacity-60" style={{ fontFamily: "var(--font-tajawal)" }}>{label}</p>
                        <p dir="ltr" className="text-sm font-medium" style={{ fontFamily: "var(--font-inter)" }}>{value}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Location */}
              <div className="rounded-2xl p-6" style={{ backgroundColor: "white", border: "1px solid rgba(184,149,106,0.1)" }}>
                <h3 className="font-black mb-3 flex items-center gap-2" style={{ color: "var(--color-sage)", fontFamily: "var(--font-tajawal)" }}>
                  <MapPin size={16} style={{ color: "var(--color-gold)" }} />
                  الموقع
                </h3>
                <p className="text-sm opacity-70 mb-3" style={{ color: "var(--color-charcoal)", fontFamily: "var(--font-ibm)" }}>
                  عمّان، المملكة الأردنية الهاشمية
                </p>
                {/* Map placeholder */}
                <div
                  className="w-full h-32 rounded-xl flex items-center justify-center text-sm opacity-40"
                  style={{ backgroundColor: "var(--color-mist)", color: "var(--color-charcoal)", fontFamily: "var(--font-tajawal)" }}
                >
                  خريطة Google Maps
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
