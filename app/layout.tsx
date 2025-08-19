import type React from "react"
import type { Metadata } from "next"
import { DM_Sans } from "next/font/google"
import "./globals.css"

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
  weight: ["400", "500", "600", "700"],
})

export const metadata: Metadata = {
  title: "SpaceManga - Indonesian Manga Universe",
  description: "Explore the vast universe of Indonesian manga with our space-themed platform",
  generator: "v0.app",
  keywords: "manga, indonesian manga, space theme, manga reader, manga collection",
  authors: [{ name: "SpaceManga Team" }],
  openGraph: {
    title: "SpaceManga - Indonesian Manga Universe",
    description: "Explore the vast universe of Indonesian manga",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <style>{`
html {
  font-family: ${dmSans.style.fontFamily};
  --font-sans: ${dmSans.variable};
}
        `}</style>
      </head>
      <body className={`${dmSans.className} overflow-x-hidden`}>{children}</body>
    </html>
  )
}
