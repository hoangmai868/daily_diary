import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Daily Diary",
  description: "Mood tracking and journaling.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
