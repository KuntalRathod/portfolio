import { ViewTransitions } from "next-view-transitions";
import { ThemeProvider } from "@/components/common/ThemeProviders";
import {
  Archivo_Black,
  Caveat,
  Cormorant_Garamond,
  JetBrains_Mono,
  Newsreader,
} from "next/font/google";

import KeyboardShortcuts from "@/components/common/KeyboardShortcuts";
import { PaperSounds } from "@/components/common/PaperSounds";
import TabPresence from "@/components/common/TabPresence";
import ScrollProgress from "@/components/common/ScrollProgress";
import ScrollToTop from "@/components/common/ScrollToTop";
import SmoothScroll from "@/components/common/SmoothScroll";
import { generateMetadata as getMetadata } from "@/config/Meta";
import AskKuntal from "@/components/chat/AskKuntal";
import Footer from "@/components/landing/Footer";
import Navbar from "@/components/landing/Navbar";
import "./globals.css";

const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });
const archivoBlack = Archivo_Black({ subsets: ["latin"], weight: "400", variable: "--font-archivo-black", display: "swap" });
const caveat = Caveat({ subsets: ["latin"], variable: "--font-caveat", display: "swap" });
const newsreader = Newsreader({ subsets: ["latin"], variable: "--font-newsreader", display: "swap" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["300", "400", "500", "600"], style: ["normal", "italic"], variable: "--font-cormorant-garamond", display: "swap" });

export const metadata = getMetadata("/");

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ViewTransitions>
      <html
        lang="en"
        suppressHydrationWarning
        className={`${jetbrains.variable} ${archivoBlack.variable} ${caveat.variable} ${newsreader.variable} ${cormorant.variable}`}
      >
        <body suppressHydrationWarning className="relative min-h-screen bg-paper text-ink">
          {/* paper, not #ffffff */}
          <div aria-hidden className="texture-fibres" />
          <div aria-hidden className="texture-grain" />
          <PaperSounds />
          <KeyboardShortcuts />
          <ScrollProgress />
          <TabPresence />

          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem={false}
            forcedTheme="light"
            disableTransitionOnChange
          >
            <SmoothScroll>
              <div className="flex min-h-screen flex-col">
                <ScrollToTop />
                <Navbar />
                <main id="content" className="flex-1">
                  {children}
                </main>
                <Footer />
                <AskKuntal />
              </div>
            </SmoothScroll>
          </ThemeProvider>
        </body>
      </html>
    </ViewTransitions>
  );
}
