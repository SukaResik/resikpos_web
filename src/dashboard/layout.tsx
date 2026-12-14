import type { Metadata } from "next";
import { Arimo } from "next/font/google";
import "./globals.css";

const arimo = Arimo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-arimo",
});

export const metadata: Metadata = {
  title: "ResikPOS - Web Manajemen",
  description: "Sistem Manajemen Kasir & Outlet Multi-Tier",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={arimo.variable}>
      <body className="bg-[#070b14] text-slate-100 antialiased font-(family-name:--font-arimo)">
        {children}
      </body>
    </html>
  );
}