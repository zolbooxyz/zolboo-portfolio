import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/LanguageContext";
import MotionProvider from "@/components/MotionProvider";
import { Analytics } from "@vercel/analytics/next";

// Apple devices render the real system font (SF Pro) via the -apple-system
// stack in tailwind.config.ts; Inter is the closest fallback everywhere else.
const inter = Inter({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

const SITE_URL = "https://zolboo.xyz";
const DESCRIPTION =
  "IT and business analysis student who turns messy problems into clear models, data insight and working systems.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Zolboo — Business Analyst & Developer",
    template: "%s · Zolboo.Xyz",
  },
  description: DESCRIPTION,
  keywords: [
    "Zolboo",
    "web developer Mongolia",
    "веб хөгжүүлэгч",
    "автоматжуулалт",
    "automation",
    "SaaS",
    "AI automation",
    "full-stack developer",
    "Ulaanbaatar",
    "Mongolia",
  ],
  authors: [{ name: "Zolboo", url: SITE_URL }],
  creator: "Zolboo",
  alternates: { canonical: "/" },
  icons: { icon: "/icon.svg" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Zolboo.Xyz",
    title: "Zolboo — Business Analyst & Developer",
    description: DESCRIPTION,
    locale: "mn_MN",
    alternateLocale: "en_US",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Zolboo — Business Analyst & Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zolboo — Business Analyst & Developer",
    description: DESCRIPTION,
    images: ["/og.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

// structured data so Google can render a rich person/professional result
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Zolboo",
  url: SITE_URL,
  jobTitle: "Business Analyst & Developer",
  description: DESCRIPTION,
  email: "mailto:zolbooq@gmail.com",
  // linked profiles so Google can connect the site to the real person
  sameAs: [
    "https://www.facebook.com/zolbooundrakhbold",
    "https://www.instagram.com/zolbooxyz",
    "https://github.com/zolbooxyz",
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ulaanbaatar",
    addressCountry: "MN",
  },
  knowsAbout: [
    "Business Analysis",
    "Process Modeling (BPMN)",
    "Data Analysis (SPSS)",
    "System Design (UML, ERD)",
    "Web Development",
  ],
};

const THEME_SCRIPT = `try{if(localStorage.getItem("theme")==="light")document.documentElement.classList.add("light")}catch(e){}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="mn" suppressHydrationWarning className={`${inter.variable}`}>
      <head>
        {/* apply saved theme before paint so light-mode visitors never see a dark flash */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <MotionProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
