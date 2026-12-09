import { Sora, Manrope } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import { LogoIntro } from "@/components/Logo";
import { JsonLd } from "@/components/ui";
import { site } from "@/data/site";
import { primaryKeywords } from "@/data/seo";
import { localBusinessSchema, websiteSchema, hardwareStoreSchema } from "@/lib/schema";

const sora = Sora({ subsets: ["latin"], variable: "--font-sora", display: "swap", weight: ["400", "500", "600", "700"] });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `Electrician in Varanasi & Sarnath | House Wiring, Online Booking — ${site.name}`,
    template: `%s | ${site.name}`,
  },
  description:
    "Varanasi aur Sarnath ka premium electrician service (Laxmi Hardware, Benipur Chauraha) — ghar ki poori wiring, rewiring, MCB/DB, fan-light fitting, inverter, AC point, earthing aur 24x7 emergency. Fixed rate, 30 din guarantee. Online booking karein.",
  keywords: primaryKeywords,
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  category: "Home Services",
  alternates: { canonical: "/" },
  formatDetection: { telephone: true, address: true, email: true },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: site.name,
    title: `Electrician in Varanasi — ${site.name}`,
    description: "Ghar ki har wiring, ek call par. Fixed rate, verified electrician, 30 din guarantee. Varanasi ke har mohalle mein.",
  },
  twitter: {
    card: "summary_large_image",
    title: `Electrician in Varanasi — ${site.name}`,
    description: "Ghar ki har wiring, ek call par. Online booking, fixed rate, 30 din guarantee.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  other: {
    "geo.region": "IN-UP",
    "geo.placename": "Sarnath, Varanasi",
    "geo.position": `${site.geo.lat};${site.geo.lng}`,
    ICBM: `${site.geo.lat}, ${site.geo.lng}`,
  },
  // Google Search Console verification code yahan daalo:
  verification: { google: "wgB1OjDqTCXyn1wLIcxo9QSnJJI4-n57lgrTippwG-g" },
  
};

export const viewport = {
  themeColor: "#06070b",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const introScript = `try{if(sessionStorage.getItem('le-intro')){document.documentElement.classList.add('no-intro')}else{sessionStorage.setItem('le-intro','1')}}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={`${sora.variable} ${manrope.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <link rel="preconnect" href="https://images.unsplash.com" />
      </head>
      <body>
        <LogoIntro />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-gold-400 focus:px-4 focus:py-2 focus:text-ink">
          Content par jaayein
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingActions />
        <JsonLd data={localBusinessSchema()} />
        <JsonLd data={websiteSchema()} />
        <JsonLd data={hardwareStoreSchema()} />
      </body>
    </html>
  );
}
