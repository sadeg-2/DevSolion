import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ThemeProvider } from "@/providers/theme-provider";
import { DirectionProvider } from "@/providers/direction-provider";
import { defaultMetadata } from "@/lib/seo/metadata";
import "@/styles/globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = defaultMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <body className="antialiased">
        <ThemeProvider>
          <DirectionProvider>
            <Navbar />
            <main className="min-h-screen">{children}</main>
            <Footer />
          </DirectionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
