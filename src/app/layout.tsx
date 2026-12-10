import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const nunito = localFont({
  src: "./fonts/nunito-latin.woff2",
  weight: "500 800",
  style: "normal",
  display: "swap",
  variable: "--v6-font-nunito",
});

export const metadata: Metadata = {
  title: "Bits2Bytes",
  description: "Platform pembelajaran coding Bits2Bytes",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={nunito.variable}>
      <body>{children}</body>
    </html>
  );
}
