import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LearnJapanese | Belajar bahasa Jepang",
  description: "Pelajaran bahasa Jepang berurutan, latihan kana, kamus, dan review kosakata dengan progres tersimpan.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#ffffff" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}
