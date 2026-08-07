import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { AppToaster } from "@/components/ui/AppToaster";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { SITE } from "@/lib/constants";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: SITE.title,
  description: SITE.description,
  openGraph: {
    title: "Lynx",
    description: "Explain your code with AI",
    url: "https://lynx.algoriphy.com",
    siteName: "Lynx",
    images: [
      {
        url: "https://lynx.algoriphy.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Lynx",
      },
    ],
    type: "website",
  },
};



export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-ink">
        <ThemeProvider>
          <Header />
          <div className="flex flex-1 flex-col">{children}</div>
          <AppToaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
