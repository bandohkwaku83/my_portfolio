import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import "@dannymichel/proxima-nova/latin.css";

import "./globals.css";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kwaku Bandoh Amankwah | Software Developer",
  description:
    "Software developer and designer in Accra, Ghana — React, Next.js, Flutter, UI/UX, and integrations for health and recruitment platforms.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={geistMono.variable}>
      <body className="min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
