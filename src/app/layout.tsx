import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ziyad Raziq · Software Engineering ITS",
  description:
    "Personal portfolio of Ziyad Raziq Lahitidra Afey. Software Engineering student at ITS Surabaya, CEO at Flexoo Software House, and Head of R&D at EDD HMTC ITS.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`}>
      <body className="min-h-screen flex flex-col bg-[var(--paper)] text-[var(--ink)] antialiased selection:bg-[var(--yellow)] selection:text-[var(--ink)]">
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
