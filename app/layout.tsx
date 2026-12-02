import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import CookieBanner from "@/components/CookieBanner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://andresgutierrez-dev.com"),
  title: {
    default: "Andrés Gutiérrez | Desarrollo web y apps",
    template: "%s",
  },
  description:
    "Páginas web a la medida, aplicaciones móviles y HablaPic, una app de comunicación aumentativa. Desarrollo con Next.js y React Native.",
  openGraph: {
    title: "Andrés Gutiérrez | Desarrollo web y apps",
    description:
      "Páginas web a la medida, aplicaciones móviles y HablaPic, una app de comunicación aumentativa.",
    url: "https://andresgutierrez-dev.com",
    siteName: "Andrés Gutiérrez",
    locale: "es_CO",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}
        <CookieBanner />
      </body>
    </html>
  );
}
