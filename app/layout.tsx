import type { Metadata } from "next"
import { Sora, DM_Sans } from "next/font/google"
import "./globals.css"

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
})

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
})

export const metadata: Metadata = {
  title: "Triponomics — Enterprise Travel Analytics",
  description: "Intelligent enterprise travel analytics for travel managers and CFOs.",
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full" style={{ fontFamily: "var(--font-dm-sans, DM Sans, sans-serif)" }}>
        {children}
      </body>
    </html>
  )
}
