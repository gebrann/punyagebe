import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "PunyaGebe — Blog",
    template: "%s | PunyaGebe",
  },
  description:
    "Blog pribadi Gebe. Nulis soal teknologi, kehidupan sehari-hari, dan dunia audio.",
  keywords: ["blog", "teknologi", "programming", "audio", "personal"],
  authors: [{ name: "Gebe" }],
  creator: "Gebe",
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://punyagebe.my.id",
    siteName: "PunyaGebe",
    title: "PunyaGebe — Blog",
    description:
      "Blog pribadi Gebe. Nulis soal teknologi, kehidupan sehari-hari, dan dunia audio.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
        style={{ background: "#0f172a", color: "#f1f5f9" }}
      >
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
