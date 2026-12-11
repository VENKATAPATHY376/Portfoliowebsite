import type { Metadata, Viewport } from "next";
import { Archivo, Inter } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import "./swiss.css";
import SmoothScroll from "@/components/motion/SmoothScroll";
import { profile } from "@/data/profile";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const SITE_URL = "https://venkatapathy.vercel.app";
const SITE_NAME = "Venkatapathy S";
const SITE_TITLE = "Venkatapathy S | Software Engineer & AI/ML Developer";
const SITE_DESCRIPTION =
  "B.Tech Computer Science (AI/ML) student in Chennai building full-stack web and mobile apps with React, Node.js, MongoDB, REST APIs and AI-integrated features.";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap"
});

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | Venkatapathy S"
  },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/"
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION
  },
  robots: {
    index: true,
    follow: true
  },
  verification: {
    google: "uo35QxX8RcN1n-vtHXMivU9TSf2DGL4Esh-eak8oEPM" // paste Google Search Console code here
  }
};

export const viewport: Viewport = {
  themeColor: "#f1f1ee",
  width: "device-width",
  initialScale: 1
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_NAME,
  url: SITE_URL,
  jobTitle: "Software Engineer",
  address: {
    "@type": "PostalAddress",
    locality: "Chennai",
    addressCountry: "IN"
  },
  sameAs: [profile.github, profile.linkedin]
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="swiss">
      <body className={`${inter.variable} ${archivo.variable}`}>
        <SmoothScroll />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        {children}
        {GA_ID ? <GoogleAnalytics gaId={GA_ID} /> : null}
      </body>
    </html>
  );
}
