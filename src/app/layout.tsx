import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fz AI — Platform AI Mode Affiliate & Peniaga Online",
  description:
    "Bersama Fz Menuju Masa Depan Lebih Baik. 10 Modul AI Mode untuk selesaikan masalah affiliate barangan & peniaga e-dagang Malaysia.",
  icons: {
    icon: "/fz-logo.jpg",
    apple: "/fz-logo.jpg",
  },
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
