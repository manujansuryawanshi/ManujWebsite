import type { Metadata, Viewport } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Manujan Suryawanshi — XR Designer | 3D Generalist | Game Design",
    template: "%s | Manujan Suryawanshi",
  },
  description: "XR Designer, 3D Generalist, and Game Designer creating immersive experiences. Portfolio featuring VR/AR games, 3D art, simulations, and interactive installations.",
  keywords: ["XR Designer", "3D Generalist", "Game Design", "VR", "AR", "Unity", "Unreal Engine", "Immersive Media", "Portfolio"],
  authors: [{ name: "Manujan Suryawanshi" }],
  creator: "Manujan Suryawanshi",
  publisher: "Manujan Suryawanshi",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://manujansportfolio.vercel.app",
    siteName: "Manujan Suryawanshi Portfolio",
    title: "Manujan Suryawanshi — XR Designer | 3D Generalist | Game Design",
    description: "XR Designer, 3D Generalist, and Game Designer creating immersive experiences.",
    images: [
      {
        url: "/images/profile/portrait.webp",
        width: 1200,
        height: 630,
        alt: "Manujan Suryawanshi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Manujan Suryawanshi — XR Designer | 3D Generalist | Game Design",
    description: "XR Designer, 3D Generalist, and Game Designer creating immersive experiences.",
    images: ["/images/profile/portrait.webp"],
  },
  verification: {
    google: "google-site-verification-code",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0f" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://www.youtube.com" />
        <link rel="dns-prefetch" href="https://www.behance.net" />
        <link rel="dns-prefetch" href="https://www.linkedin.com" />
      </head>
      <body className="min-h-full flex flex-col">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}