import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import LogoIntro from "./components/LogoIntro";
import "./globals.css";
import CharzboxIntro from "./components/CharzboxIntro";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CharzBox | EV Charging & Infrastructure Solutions",
  description:
    "Reliable EV charging infrastructure and electrical engineering solutions for residential, commercial and enterprise environments.",
  icons: {
    icon: "/logo/logo.jpeg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <LogoIntro />
        <CharzboxIntro />
        {children}
      </body>
    </html>
  );
}
