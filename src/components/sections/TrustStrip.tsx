"use client";

const credentials = [
  "الكلية الملكية للأطباء النفسيين · المملكة المتحدة",
  "الرابطة الأمريكية للطب النفسي",
  "الرابطة العالمية للطب النفسي",
  "المجلة العربية للطب النفسي · رئيس التحرير",
  "مستشفى الرشيد · المؤسس",
  "جامعة عين شمس · القاهرة",
  "Royal College of Psychiatrists · UK",
  "American Psychiatric Association · Distinguished International Fellow",
];

const allItems = [...credentials, ...credentials];

export default function TrustStrip() {
  return (
    <section
      className="py-5 overflow-hidden border-y"
      style={{
        backgroundColor: "var(--color-mist)",
        borderColor: "rgba(184,149,106,0.15)",
      }}
      aria-label="المؤهلات والاعتمادات"
    >
      <div className="marquee-track">
        {allItems.map((item, i) => (
          <div key={i} className="flex items-center gap-5 px-5 shrink-0">
            <span
              className="text-sm font-medium whitespace-nowrap"
              style={{ color: "var(--color-sage)", fontFamily: "var(--font-tajawal)" }}
            >
              {item}
            </span>
            <span
              className="w-1.5 h-1.5 rounded-full shrink-0"
              style={{ backgroundColor: "var(--color-gold)" }}
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
