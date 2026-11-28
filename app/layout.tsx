import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";
import { EVENT_NAME, EVENT_PITCH } from "@/lib/constants";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${EVENT_NAME} — Concept Pitch Demo`,
  description: `${EVENT_PITCH} High-altitude celebration of motorcycles, ridership, culture and freedom in Northeast India.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${inter.variable} dark h-full antialiased`}
    >
      <body className="min-h-full bg-[#070B14] text-[#F5F7FA] font-sans selection:bg-[#FFB347]/30 selection:text-white overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
