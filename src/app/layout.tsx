import type { Metadata } from "next"
import { Inter, Poppins } from "next/font/google"
import "./globals.css"
import AOSProvider from "@/components/AOSProvider"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "700"]
})

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"]
})

export const metadata: Metadata = {
  title: "EcoCase",
  description: "Eco-friendly Case"
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <AOSProvider>{children}</AOSProvider>
      </body>
    </html>
  )
}
