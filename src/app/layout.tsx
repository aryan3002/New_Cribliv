import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { Toaster } from "react-hot-toast";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CribLiv - Find Your Perfect Home with Zero Brokerage",
  description: "India's most trusted property rental platform with zero brokerage. Find verified homes, PGs, and apartments across major Indian cities.",
  keywords: ["rental", "property", "homes", "PG", "apartments", "India", "zero brokerage", "verified properties"],
  authors: [{ name: "Cribliv Ventures Pvt Ltd." }],
  openGraph: {
    title: "CribLiv - Find Your Perfect Home with Zero Brokerage",
    description: "India's most trusted property rental platform with zero brokerage.",
    url: "https://cribliv.com",
    siteName: "CribLiv",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CribLiv - Find Your Perfect Home with Zero Brokerage",
    description: "India's most trusted property rental platform with zero brokerage.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} antialiased`}>
        <ThemeProvider defaultTheme="system">
          {children}
          <Toaster
            position="top-center"
            toastOptions={{
              duration: 4000,
              style: {
                background: 'var(--background)',
                color: 'var(--foreground)',
                border: '1px solid var(--border)',
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
