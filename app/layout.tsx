import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Diwakar P | AI Engineer & Data Science Student",
  description:
    "Building AI Systems That Solve Real Problems. Specializing in LLMs, RAG, NLP, and Generative AI.",
  keywords:
    "Diwakar P, AI Engineer, Machine Learning, Data Science, LLM, RAG, NLP, Portfolio",
  authors: [{ name: "Diwakar P" }],
  openGraph: {
    title: "Diwakar P - AI Engineer Portfolio",
    description: "Building AI Systems That Solve Real Problems",
    url: "https://diwakar-portfolio.com",
    siteName: "Diwakar P Portfolio",
    images: [
      {
        url: "https://diwakar-portfolio.com/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Diwakar P - AI Engineer Portfolio",
    description: "Building AI Systems That Solve Real Problems",
    images: ["https://diwakar-portfolio.com/twitter-card.png"],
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
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
