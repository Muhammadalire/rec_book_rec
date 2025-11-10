import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "✨ Magical Book Finder ✨",
  description: "Discover enchanting Indonesian books with our magical book finder. Perfect for finding your next romantic read!",
  keywords: ["Indonesian books", "Tere Liye", "romance novels", "book recommendations", "magical finder"],
  authors: [{ name: "Magical Book Finder" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "✨ Magical Book Finder ✨",
    description: "Discover enchanting Indonesian books and find your perfect romantic read",
    url: "https://magical-book-finder.vercel.app",
    siteName: "Magical Book Finder",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "✨ Magical Book Finder ✨",
    description: "Discover enchanting Indonesian books and find your perfect romantic read",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
