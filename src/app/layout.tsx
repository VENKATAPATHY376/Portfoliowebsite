import type { Metadata, Viewport } from "next";
import { Archivo, Inter } from "next/font/google";
import "./globals.css";
import "./swiss.css";
import SmoothScroll from "@/components/motion/SmoothScroll";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap"
});

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });

export const metadata: Metadata = {
  title: "VENKATAPATHY S. — Software Engineer",
  description: "Portfolio of VENKATAPATHY S.: Computer Science (AI/ML) undergraduate and software engineer building full-stack web and mobile applications.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "VENKATAPATHY S. — Software Engineer",
    description: "Experience, selected projects, skills and contact."
  }
};

export const viewport: Viewport = {
  themeColor: "#f1f1ee",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="swiss">
      <body className={`${inter.variable} ${archivo.variable}`}>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
