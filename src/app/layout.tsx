import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./workspace-navigation.css";

const nunito = localFont({
  src: "./fonts/nunito-latin.woff2",
  weight: "500 800",
  style: "normal",
  display: "swap",
  variable: "--v6-font-nunito",
});

export const metadata: Metadata = {
  title: "bits2bytes",
  description: "Platform pembelajaran coding bits2bytes",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={nunito.variable}>
      <body>{children}</body>
    </html>
  );
}
