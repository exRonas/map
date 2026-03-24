import React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
})

const playfair = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  variable: "--font-playfair",
})

export const metadata: Metadata = {
  title: "Литературная карта Павлодарского Прииртышья",
  description:
    "Интерактивная карта литературного наследия Павлодарского Прииртышья — авторы, произведения и памятные места региона. Проект Павлодарской областной библиотеки им. С.М. Торайгырова.",
  keywords: [
    "литературная карта",
    "Павлодар",
    "Прииртышье",
    "библиотека",
    "Торайгыров",
    "казахская литература",
    "әдеби карта",
  ],
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
