import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : "https://www.oluwafemi.work")
  ),
  title: "Hey, Femi's here! | Oluwatobi Oluwafemi — Product Designer",
  description:
    "From idea to shipped, without the mess. Oluwafemi is a Product Designer combining research, systems thinking, and AI-powered workflows to design intelligent digital products.",
  keywords: [
    "Product Designer",
    "UI/UX Designer",
    "Design Systems",
    "AI Products",
    "Fintech",
    "Oluwafemi",
    "Oluwatobi Oluwafemi",
  ],
  openGraph: {
    title: "Hey, Femi's here! | Oluwatobi Oluwafemi — Product Designer",
    description:
      "From idea to shipped, without the mess. Oluwafemi is a Product Designer combining research, systems thinking, and AI-powered workflows to design intelligent digital products.",
    url: "https://www.oluwafemi.work",
    siteName: "Oluwatobi Oluwafemi Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hey, Femi's here! | Oluwatobi Oluwafemi — Product Designer",
    description:
      "From idea to shipped, without the mess. Oluwafemi is a Product Designer combining research, systems thinking, and AI-powered workflows to design intelligent digital products.",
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
          href="https://fonts.googleapis.com/css2?family=Alex+Brush&family=Birthstone&family=IBM+Plex+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-white text-neutral-900 selection:bg-neutral-900 selection:text-white">
        {children}
      </body>
    </html>
  );
}
