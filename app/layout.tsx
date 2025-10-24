import type { Metadata } from "next";
import { Manrope, Poppins } from "next/font/google";
import "./globals.css";

import MotionProvider from "@/components/providers/MotionProvider";
import BackgroundEffects from "@/components/ui/BackgroundEffects";
import StructuredData from "@/components/seo/StructuredData";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display"
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans"
});

const title = "Divinoft Developers | Full-Stack Web Development Agency in India";
const description =
  "Divinoft Developers delivers A-Z website solutions across India: strategy, UX/UI design, Python & Django engineering, MERN applications, hosting, SEO, and enterprise maintenance tailored from Salem, Tamil Nadu.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "Divinoft Developers",
    "web development company India",
    "Python Django development",
    "MERN stack agency",
    "website redesign experts",
    "SEO agency Salem Tamil Nadu",
    "full stack web development",
    "custom web applications India"
  ],
  authors: [{ name: "Divinoft Developers" }],
  openGraph: {
    title,
    description,
    url: "https://agentic-2c23cda1.vercel.app",
    siteName: "Divinoft Developers",
    locale: "en_IN",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title,
    description
  },
  metadataBase: new URL("https://agentic-2c23cda1.vercel.app"),
  alternates: {
    canonical: "https://agentic-2c23cda1.vercel.app"
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true
    }
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${manrope.variable}`} suppressHydrationWarning>
      <body className="bg-[#050510] text-white antialiased">
        <StructuredData />
        <MotionProvider>
          <BackgroundEffects />
          <div className="relative flex min-h-screen flex-col overflow-hidden">
            {children}
          </div>
        </MotionProvider>
      </body>
    </html>
  );
}
