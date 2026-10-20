import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LearnJapanese | Ruang belajar pribadi",
  description: "Belajar bahasa Jepang sedikit demi sedikit. Pelajari kana, tulis langsung, dan simpan perkembangan belajarmu.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#1c2b45" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}
