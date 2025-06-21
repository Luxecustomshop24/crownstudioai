import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@/components/analytics"
import { Suspense } from "react"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL("https://crownstudio.ai"),
  title: {
    default: "Crown Studio AI - Royal Design Intelligence",
    template: "%s | Crown Studio AI",
  },
  description:
    "Create stunning designs with AI-powered royal intelligence. The world's most sophisticated design platform.",
  keywords: ["AI design", "graphic design", "royal design", "design intelligence", "creative AI"],
  authors: [{ name: "Crown Studio AI" }],
  creator: "Crown Studio AI",
  publisher: "Crown Studio AI",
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
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://crownstudio.ai",
    title: "Crown Studio AI - Royal Design Intelligence",
    description:
      "Create stunning designs with AI-powered royal intelligence. The world's most sophisticated design platform.",
    siteName: "Crown Studio AI",
    images: [
      {
        url: "https://crownstudio.ai/og-image.png",
        width: 1200,
        height: 630,
        alt: "Crown Studio AI - Royal Design Intelligence",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Crown Studio AI - Royal Design Intelligence",
    description:
      "Create stunning designs with AI-powered royal intelligence. The world's most sophisticated design platform.",
    images: ["https://crownstudio.ai/og-image.png"],
    creator: "@crownstudioai",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Suspense fallback={<div>Loading...</div>}>
          {children}
          <Analytics GA_MEASUREMENT_ID="G-GTTDEJXQGT" />
        </Suspense>
      </body>
    </html>
  )
}
