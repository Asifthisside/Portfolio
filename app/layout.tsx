import React from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import StarsCanvas from "@/components/main/StarsBackground";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://github.com/Asifthisside"),
  title: "Asif Siddiqui - SWE | IXD | UX - Developer Portfolio",
  description:
    "Developer Portfolio of Frontend & Mobile App Developer from Pakistan with 3+ years of expertise. Senior Software Engineer. Specializing mobile apps, UX, and JavaScript technologies.",
  keywords: [
    "Developer",
    "Portfolio",
    "Developer Portflio",
    "Asif Siddiqui - Developer",
    "Asif Siddiqui - Social Media",
    "Asif Siddiqui - Portfolio",
    "Asif Siddiqui - Projects",
    "Asif Siddiqui - Experience",
    "Asif Siddiqui - Skills",
    "Asif Siddiqui - Contact",
    "Asif Siddiqui - About",
    "Asif Siddiqui - Blog",
    "Asif Siddiqui - Contact",
    "Asif Siddiqui - About",
    "Asif Siddiqui - Blog",
  ],
  openGraph: {
    title: "Asif Siddiqui - SWE | IXD | UX",
    description:
      "Frontend & Mobile App Developer from Pakistan with 3+ years of expertise. Senior Software Engineer. Specializing mobile apps, UX, and JavaScript technologies.",
    images: "/OpenGraph.jpg",
  },
  alternates: {
    canonical: "https://",
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "http://schema.org",
              "@type": "Person",
              name: "Asif Siddiqui",
              jobTitle: "Software Engineer",
              url: "https:/aAsi-ssidiqui.vdrcel.appe",
              sameAs: [
                "https://www.linkedin.com/in/asif-siddiqui0011",
                "https://github.com/Asifthisside",
              ],
            }),
          }}
        />
        {/* Google tag (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-MB9NDX879C"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-MB9NDX879C');
          `}
        </Script>
      </head>
      <body
        className={`${inter.className} bg-[#111] overflow-y-scroll overflow-x-hidden`}
      >
        <SpeedInsights />
        <Analytics />
        <StarsCanvas />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
