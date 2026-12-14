import type { Metadata, Viewport } from "next";
import "@fontsource/playfair-display/500.css";
import "@fontsource/playfair-display/600.css";
import "@fontsource/playfair-display/700.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/700.css";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { PublicConfigProvider } from "@/components/visitor/PublicConfigProvider";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "https://bendungan-kateng.vercel.app/");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Bendungan Kateng | Wisata Desa Kateng, Lombok Tengah",
  description:
    "Pembelian tiket masuk Bendungan Kateng di Desa Kateng, Lombok Tengah. Mendukung kategori Tamu Lokal & Pengunjung Umum dengan pembayaran Tunai.",
  icons: {
    icon: "/brand/bendungan-kateng-logo.svg",
    shortcut: "/brand/bendungan-kateng-logo.svg",
    apple: "/brand/bendungan-kateng-logo.svg",
  },
  openGraph: {
    title: "Bendungan Kateng | Wisata Desa Kateng, Lombok Tengah",
    description:
      "Pembelian tiket masuk Bendungan Kateng di Desa Kateng, Lombok Tengah. Mendukung kategori Tamu Lokal & Pengunjung Umum dengan pembayaran Tunai.",
    type: "website",
    locale: "id_ID",
    siteName: "Bendungan Kateng",
    images: [
      {
        url: "/brand/bendungan-kateng-og.png",
        width: 1200,
        height: 630,
        alt: "Logo Bendungan Kateng",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bendungan Kateng | Wisata Desa Kateng, Lombok Tengah",
    description:
      "Pembelian tiket masuk Bendungan Kateng di Desa Kateng, Lombok Tengah. Mendukung kategori Tamu Lokal & Pengunjung Umum dengan pembayaran Tunai.",
    images: ["/brand/bendungan-kateng-og.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="min-h-screen antialiased flex flex-col">
        <SmoothScrollProvider>
          <PublicConfigProvider>{children}</PublicConfigProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
