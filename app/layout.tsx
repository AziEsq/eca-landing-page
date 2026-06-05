import type { Metadata } from "next";
import { Fraunces, Inter_Tight } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["opsz", "SOFT"],
  display: "swap",
});

const interTight = Inter_Tight({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://emeraldcityautomation.com"),
  title: {
    default: "Emerald City Automation",
    template: "%s · Emerald City Automation",
  },
  description:
    "Custom data visualization, AI integration, and workflow automation for law firms and political organizations.",
  openGraph: {
    title: "Emerald City Automation",
    description: "The data is yours. The advantage is built.",
    url: "https://emeraldcityautomation.com",
    siteName: "Emerald City Automation",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Emerald City Automation",
    description: "The data is yours. The advantage is built.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${interTight.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-ink font-sans">
        {children}
      </body>
    </html>
  );
}
