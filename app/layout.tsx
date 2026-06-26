import type { Metadata, Viewport } from "next";
import { Inter, Space_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const spaceMono = Space_Mono({
  variable: "--font-mono",
  weight: ["400", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Quelli che (non) pensano",
  description:
    "Progetto di Net Art: un feed che scorre da solo. Più scrolli, più le identità si omologano, finché l'«io» sparisce nella massa. Ispirato a «Quelli che non pensano» di Marracash & Coez.",
  openGraph: {
    title: "Quelli che (non) pensano",
    description:
      "Un feed che scorre da solo: le identità si omologano fino ad annullarsi. Progetto di Net Art — Accademia di Belle Arti di Brera.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#060608",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="it" className={`${inter.variable} ${spaceMono.variable} h-full antialiased`}>
      <body className="min-h-full bg-black text-fg">{children}</body>
    </html>
  );
}
