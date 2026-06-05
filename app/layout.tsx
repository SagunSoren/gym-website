import type { Metadata } from "next";
import { Barlow } from "next/font/google";
import "./globals.css";
import ScrollToTop from "@/components/ScrolltoTop";
import WhatsAppButton from "@/components/Whatsapp";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "IronForge Gym — Push Your Limits",
  description: "Transform your body with elite training, world-class facilities, and coaches who give a damn about your results.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={barlow.variable}>
      <body>{children}
        <ScrollToTop/>
        <WhatsAppButton/>
      </body>
    </html>
  );
}