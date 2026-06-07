import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "O'zbek TTS Matn Normalizatori",
  description:
    "O'zbek tilidagi matnlarni nutqqa aylantirish (TTS) uchun normallashtirish tizimi",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uz">
      {/* suppressHydrationWarning: brauzer kengaytmalari <body> ga atribut
          (masalan __processed__) qo'shib, hidratatsiya nomuvofiqligiga sabab
          bo'ladi. Bu bizning kodimizga aloqasiz, shuning uchun bostiramiz. */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
