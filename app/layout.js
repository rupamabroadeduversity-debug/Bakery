import { Cormorant_Garamond, Manrope, Caveat } from "next/font/google";
import "./globals.css";
import { InquiryProvider } from "@/context/InquiryContext";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/common/ScrollProgress";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-accent",
  display: "swap",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata = {
  title: "L'Étoile - Artisan Premium Bakery",
  description: "Experience freshly baked organic croissants, artisan sourdoughs, custom celebration cakes, and French pastries, crafted with love and passion every morning.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-espresso selection:bg-caramel selection:text-cream">
        <InquiryProvider>
          <ScrollProgress />
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
        </InquiryProvider>
      </body>
    </html>
  );
}
