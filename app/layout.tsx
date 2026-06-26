import type React from "react"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { PageTransition } from "@/components/animations"
import { AuthProvider } from "@/components/auth-provider"

const inter = Inter({ subsets: ["latin"] })
export const metadata = {
  title: "Karnataka Vidyarthi Koota (KVK)",
  description: "A social service and cultural organization",
  generator: 'v0.dev',
  icons: {
    icon: "/kvk-logo.png",
    shortcut: "/kvk-logo.png",
    apple: "/kvk-logo.png",
  },
  openGraph: {
    title: "Karnataka Vidyarthi Koota (KVK)",
    description: "A social service and cultural organization",
    images: [
      {
        url: "/kvk-logo.png",
        width: 800,
        height: 600,
      },
    ],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <AuthProvider>
          <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
            <div className="flex min-h-screen flex-col">
              <Navbar />
              <main className="flex-1">
                <PageTransition>{children}</PageTransition>
              </main>
              <Footer />
            </div>
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  )
}