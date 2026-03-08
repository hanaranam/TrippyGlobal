import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import PhoneFrame from "@/components/PhoneFrame";
import PageTransition from "@/components/PageTransition";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
});

export const metadata: Metadata = {
  title: "Trippy – Travel AI",
  description: "AI-integrated travel suggestions",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakarta.variable}`}>
      <body className="antialiased min-h-screen bg-[#1a1a1a] text-white font-sans">
        <PhoneFrame>
          <PageTransition>{children}</PageTransition>
        </PhoneFrame>
      </body>
    </html>
  );
}
