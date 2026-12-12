import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Spring Lake Farm — Redesign concept",
  description: "A proposed resident-focused homepage for Spring Lake Farm HOA.",
  robots: { index: false },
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
