import type { Metadata } from "next";
import "./globals.css";
import { PageTransitions } from "./components/PageTransitions";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : "https://www.oluwafemi.work")
  ),
  title: "Oluwafemi — Product Designer & Design Engineer",
  icons: {
    icon: "/images/femi.png",
    shortcut: "/images/femi.png",
    apple: "/images/femi.png",
  },
  description:
    "Product designer who ships. Interfaces designed with intent and brought to life in code.",
  keywords: [
    "Product Designer",
    "Design Engineer",
    "UI/UX Designer",
    "Design Systems",
    "AI Products",
    "Fintech",
    "Oluwafemi",
    "Oluwatobi Oluwafemi",
  ],
  openGraph: {
    title: "Oluwafemi — Product Designer & Design Engineer",
    description:
      "Product designer who ships. Interfaces designed with intent and brought to life in code.",
    url: "https://www.oluwafemi.work",
    siteName: "Oluwatobi Oluwafemi Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Oluwafemi — Product Designer & Design Engineer",
    description:
      "Product designer who ships. Interfaces designed with intent and brought to life in code.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Alex+Brush&family=Birthstone&family=Caveat:wght@600&family=IBM+Plex+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-white text-neutral-900 selection:bg-neutral-900 selection:text-white">
        <PageTransitions>{children}</PageTransitions>
      </body>
    </html>
  );
}
