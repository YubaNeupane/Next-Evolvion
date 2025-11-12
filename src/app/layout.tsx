import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AnimatePresence, motion } from "framer-motion";
import "./globals.css";
import { Navbar } from "@/components/molecules/Navbar";
import { Footer } from "@/components/molecules/Footer";
import { BackgroundEffects } from "@/components/ui/BackgroundEffects";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Next Evolvion - Empowering Software Innovation",
  description:
    "A U.S.-based IT company redefining software intelligence and innovation. Expanding globally from the U.S. to Nepal and beyond.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <BackgroundEffects />
        <Navbar />
        <main className="min-h-screen relative z-10 w-full">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
