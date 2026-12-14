import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/Nav/Nav";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://apknu.com"),
  title: {
    default: "APKNU.COM - Android Apps, Guides & Official Store Links",
    template: "%s | APKNU.COM",
  },
  description:
    "Discover useful Android apps, step-by-step guides, security tips, and official Play Store links on APKNU.COM.",
  other: {
    "google-adsense-account": "ca-pub-5866030561833280",
  },
  openGraph: {
    type: "website",
    siteName: "APKNU.COM",
    url: "https://apknu.com",
    title: "APKNU.COM - Android Apps, Guides & Official Store Links",
    description:
      "Discover useful Android apps, step-by-step guides, security tips, and official Play Store links on APKNU.COM.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body
        className="min-h-full flex flex-col bg-gray-50 text-gray-900"
        suppressHydrationWarning
      >
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-XHM82YRQLS"
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-XHM82YRQLS');
          `}
        </Script>
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5866030561833280"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}