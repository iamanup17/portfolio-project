import type React from "react";
import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Anup Manwatkar Portfolio",
  description:
    "A modern, animation-first portfolio showcasing creative development work",
  keywords: [
    "portfolio",
    "developer",
    "creative",
    "frontend",
    "react",
    "nextjs",
  ],
  authors: [{ name: "Anup Manwatkar" }],
  creator: "Anup Manwatkar",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://dev-anup.netlify.app/",
    title: "Anup Manwatkar Portfolio",
    description:
      "A modern, animation-first portfolio showcasing creative development work",
    siteName: "Anup Manwatkar Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anup Manwatkar Portfolio",
    description:
      "A modern, animation-first portfolio showcasing creative development work",
    creator: "@iamanup",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#0f172a" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=5"
        />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        {/* <body className={`${poppins.variable} font-sans antialiased`}> */}
        {children}
      </body>
    </html>
  );
}
