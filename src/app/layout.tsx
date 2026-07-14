import type { Metadata } from "next";
import { Archivo, Space_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/motion/SmoothScroll";

const sans = Archivo({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = Archivo({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-display",
  display: "swap",
});

const mono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://brewmediaglobal.com"),
  title: "Brew Media, White-label marketing execution for agencies",
  description:
    "Brew Media is a white-label marketing outsourcing partner. We deliver creative and marketing execution under your brand, so agencies scale without hiring.",
  keywords: [
    "white-label marketing",
    "marketing outsourcing",
    "white-label agency",
    "social media management",
    "content production",
    "performance marketing",
    "Brew Media",
  ],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: "https://brewmediaglobal.com",
    siteName: "Brew Media",
    title: "Brew Media, White-label marketing execution for agencies",
    description:
      "White-label marketing execution under your brand, so agencies scale without hiring, across content, social, branding, and performance.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Brew Media, White-label marketing for agencies",
    description:
      "White-label marketing execution under your brand, so agencies scale without hiring.",
  },
};

// Set the saved theme before paint to avoid a flash of the wrong palette.
const themeScript = `try{var t=localStorage.getItem('brew-theme');document.documentElement.setAttribute('data-theme',t==='mocha'?'mocha':'midnight');}catch(e){document.documentElement.setAttribute('data-theme','midnight');}`;

// Structured data so search engines have explicit info about the business.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://brewmediaglobal.com/#organization",
      name: "Brew Media",
      url: "https://brewmediaglobal.com",
      email: "info@brewmediaglobal.com",
      telephone: "+91-8319669718",
      logo: "https://brewmediaglobal.com/icon.svg",
      image: "https://brewmediaglobal.com/icon.svg",
      description:
        "Brew Media is a white-label marketing outsourcing partner. We deliver creative and marketing execution under your brand, so agencies scale without hiring.",
      sameAs: ["https://www.instagram.com/brew.media.in"],
    },
    {
      "@type": "WebSite",
      "@id": "https://brewmediaglobal.com/#website",
      url: "https://brewmediaglobal.com",
      name: "Brew Media",
      description:
        "White-label marketing execution for agencies, across content, social, branding, and performance.",
      publisher: { "@id": "https://brewmediaglobal.com/#organization" },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${sans.variable} ${display.variable} ${mono.variable}`}
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
