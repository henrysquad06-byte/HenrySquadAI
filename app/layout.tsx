import type React from "react"
import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Henry Squad AI",
  description: "A friendly AI learning assistant for students to learn, code, and create.",
  applicationName: "Henry Squad AI",
  icons: {
    icon: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/favicon.png`,
  },
  openGraph: {
    title: "Henry Squad AI",
    description: "A friendly AI learning assistant for students to learn, code, and create.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Henry Squad AI",
    description: "A friendly AI learning assistant for students to learn, code, and create.",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
