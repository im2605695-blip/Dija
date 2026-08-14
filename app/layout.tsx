import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DIJA Étoile | Make Every Moment Shine",
  description:
    "DIJA Étoile — curated celebrations, thoughtful details, signature catering and elevated experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}