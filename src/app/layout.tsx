import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: "Gabe Kane | Developer, Writer, and Creator",
    template: "%s | Gabe Kane",
  },
  description: "Personal website of Gabe Kane. Developer, writer, and creator sharing thoughts on web development, design, and technology.",
  keywords: ["Gabe Kane", "developer", "web development", "blog", "technology", "design"],
  authors: [{ name: "Gabe Kane" }],
  creator: "Gabe Kane",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://gabekane.com",
    siteName: "Gabe Kane",
    title: "Gabe Kane | Developer, Writer, and Creator",
    description: "Personal website of Gabe Kane. Developer, writer, and creator sharing thoughts on web development, design, and technology.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Gabe Kane",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gabe Kane | Developer, Writer, and Creator",
    description: "Personal website of Gabe Kane. Developer, writer, and creator sharing thoughts on web development, design, and technology.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
