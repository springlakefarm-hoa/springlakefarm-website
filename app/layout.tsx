import type { Metadata } from "next";
import Header from "./components/Header";
import Footer from "./components/Footer";
import "./globals.css";
import Head from "next/head";

export const metadata: Metadata = {
  title: {
    default: "Spring Lake Farm Homeowners Association",
    template: "%s · Spring Lake Farm HOA",
  },
  description:
    "Resident resources, forms, news and board contacts for Spring Lake Farm in Stafford, Virginia.",
  robots: { index: false }, // keep until launch
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2"
        >
          Skip to main content
        </a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
