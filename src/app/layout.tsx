import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fz AI",
  description:
    "Bersama Fz Menuju Masa Depan Lebih Baik. 18 Modul AI Mode untuk selesaikan masalah affiliate barangan & peniaga e-dagang Malaysia.",
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/fz-icon-192-v3.png", sizes: "192x192", type: "image/png" },
      { url: "/fz-icon-v3.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/fz-icon-192-v3.png",
    apple: [{ url: "/fz-icon-v3.png", sizes: "512x512", type: "image/png" }],
  },
  appleWebApp: {
    capable: true,
    title: "Fz AI",
    statusBarStyle: "black-translucent",
  },
};

export const viewport: Viewport = {
  themeColor: "#080810",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ms" className="dark">
      <body className="antialiased min-h-screen bg-[#06060b] text-slate-100">
        {children}
      </body>
    </html>
  );
}
