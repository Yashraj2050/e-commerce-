import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GameGear - Premium Gaming Accessories",
  description: "Discover the best gaming accessories and spare parts. Elevate your gaming experience with our premium collection of keyboards, mice, headsets, controllers, and more.",
  keywords: ["gaming accessories", "gaming gear", "keyboards", "mice", "headsets", "controllers", "gaming spare parts", "gaming peripherals"],
  authors: [{ name: "GameGear Team" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "GameGear - Premium Gaming Accessories",
    description: "Discover the best gaming accessories and spare parts for serious gamers.",
    url: "https://gamegear.com",
    siteName: "GameGear",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "GameGear - Premium Gaming Accessories",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GameGear - Premium Gaming Accessories",
    description: "Discover the best gaming accessories and spare parts for serious gamers.",
    images: ["/og-image.png"],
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
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground min-h-screen flex flex-col`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <Navigation />
          <main className="flex-1">{children}</main>
          <Footer />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
