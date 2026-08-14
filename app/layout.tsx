import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { LanguageProvider } from "@/components/language-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ScrollToTop } from "@/components/layout/scroll-to-top";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://yangi-uzbekistan.uz"),
  applicationName: "Yangi O'zbekiston",
  title: {
    default: "Yangi O'zbekiston — shaharsozlik va investitsiya loyihasi",
    template: "%s | Yangi O'zbekiston",
  },
  description:
    "Yangi O'zbekiston — zamonaviy shaharsozlik, turar joy, biznes, ta'lim, sport va infratuzilma loyihasi.",
  keywords: [
    "Yangi Uzbekistan",
    "New Uzbekistan",
    "Tashkent development",
    "real estate Uzbekistan",
    "luxury villas",
    "business centers",
    "smart city",
    "construction projects",
  ],
  authors: [{ name: "Yangi O'zbekiston" }],
  creator: "Yangi O'zbekiston",
  icons: {
    icon: "/new-uzb-logo.jpg",
    shortcut: "/new-uzb-logo.jpg",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["uz_UZ", "ru_RU"],
    title: "Yangi O'zbekiston — A New Era of Urban Development",
    description:
      "A visionary urban development showcasing premium architecture, infrastructure and lifestyle across the new district.",
    siteName: "Yangi O'zbekiston",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yangi O'zbekiston",
    description:
      "A visionary urban development showcasing premium architecture, infrastructure and lifestyle.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "/",
    languages: {
      uz: "/",
      en: "/",
      ru: "/",
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable} font-sans`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <LanguageProvider>
            <Navbar />
            <main className="min-h-screen">{children}</main>
            <Footer />
            <ScrollToTop />
            <Toaster richColors position="top-center" />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
