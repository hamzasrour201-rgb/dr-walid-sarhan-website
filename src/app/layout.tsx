import type { Metadata } from "next";
import { Tajawal, IBM_Plex_Sans_Arabic, Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/ui/CustomCursor";
import LoadingScreen from "@/components/ui/LoadingScreen";
import LenisProvider from "@/components/providers/LenisProvider";

const tajawal = Tajawal({
  subsets: ["arabic"],
  weight: ["400", "500", "700", "800", "900"],
  variable: "--font-tajawal",
  display: "swap",
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500"],
  variable: "--font-ibm",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "د. وليد سرحان | مستشار أول في الطب النفسي — عمّان، الأردن",
  description:
    "الدكتور وليد سرحان، مستشار أول في الطب النفسي بخبرة تمتد لأكثر من 45 عاماً. زميل الكلية الملكية للأطباء النفسيين (المملكة المتحدة)، وزميل متميز من الرابطة الأمريكية للطب النفسي. مؤسس مستشفى الرشيد، ورئيس تحرير المجلة العربية للطب النفسي. عيادة في عمّان، الأردن.",
  keywords: [
    "دكتور وليد سرحان",
    "طب نفسي عمان",
    "مستشار نفسي أردن",
    "علاج اكتئاب",
    "علاج قلق",
    "مستشفى الرشيد",
    "طبيب نفسي",
    "الصحة النفسية الأردن",
    "psychiatrist Amman Jordan",
    "Dr Walid Sarhan",
  ],
  authors: [{ name: "د. وليد سرحان" }],
  creator: "Hook Marketing Agency",
  metadataBase: new URL("https://dr-walid-sarhan.com"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "د. وليد سرحان | مستشار أول في الطب النفسي",
    description:
      "45+ عاماً من الخبرة في الطب النفسي. عيادة في عمّان، الأردن.",
    url: "https://dr-walid-sarhan.com",
    siteName: "د. وليد سرحان",
    locale: "ar_JO",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "د. وليد سرحان | مستشار أول في الطب النفسي",
    description: "45+ عاماً من الخبرة في الطب النفسي. عيادة في عمّان، الأردن.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${tajawal.variable} ${ibmPlexArabic.variable} ${cormorant.variable} ${inter.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Physician",
              name: "الدكتور وليد سرحان",
              alternateName: "Dr. Walid Sarhan",
              description:
                "مستشار أول في الطب النفسي بخبرة أكثر من 45 عاماً في عمّان، الأردن",
              url: "https://dr-walid-sarhan.com",
              telephone: ["+96278 8277441", "+96277 7220800"],
              address: {
                "@type": "PostalAddress",
                addressLocality: "عمّان",
                addressCountry: "JO",
              },
              medicalSpecialty: "Psychiatry",
              alumniOf: {
                "@type": "EducationalOrganization",
                name: "جامعة عين شمس، القاهرة",
              },
              memberOf: [
                { "@type": "Organization", name: "الكلية الملكية للأطباء النفسيين، المملكة المتحدة" },
                { "@type": "Organization", name: "الرابطة الأمريكية للطب النفسي" },
                { "@type": "Organization", name: "الرابطة العالمية للطب النفسي" },
              ],
            }),
          }}
        />
      </head>
      <body
        className="min-h-screen antialiased"
        style={{
          fontFamily: "var(--font-ibm), sans-serif",
          backgroundColor: "var(--color-cream)",
          color: "var(--color-charcoal)",
        }}
      >
        <LoadingScreen />
        <LenisProvider>
          <CustomCursor />
          <Header />
          <main>{children}</main>
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}
