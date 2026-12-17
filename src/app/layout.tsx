import "./globals.css";
import type { Metadata } from "next";
import { Libre_Franklin } from "next/font/google";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";

const libreFranklin = Libre_Franklin({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-libre-franklin",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://silkroadwire.com"),
  title: {
    default: "The Silk Road Wire — Eurasian & Central Asian Intelligence",
    template: "%s | The Silk Road Wire",
  },
  description:
    "Daily geopolitical, economic, and strategic intelligence wire covering Kazakhstan, Uzbekistan, Kyrgyzstan, Tajikistan, Turkmenistan, and Eurasian trade corridors.",
  icons: {
    icon: [
      { url: "/swIcon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={libreFranklin.variable}>
      <body
        className={`${libreFranklin.variable} ${libreFranklin.className} bg-[#FFFFFF] text-[#0A0A0A] antialiased selection:bg-[#26619C] selection:text-white`}
      >
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}