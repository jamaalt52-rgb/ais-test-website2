import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "TANDIA | Professional Moving & Cleaning Services",
  description:
    "We Move It. We Clean It. You Relax. Expert residential and commercial moving, packing, and deep cleaning services.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${outfit.variable} font-sans antialiased bg-[var(--color-tandia-beige)] text-[#111111]`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
