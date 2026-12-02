import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeaderVisibility from "@/components/HeaderVisibility";
import WIPBanner from "@/components/WIPBanner";

export const metadata: Metadata = {
  title: "TapeReader Research",
  description:
    "How well-known investors and traders actually work, how markets fall and recover, and what holds up when the claims are checked against data.",
  openGraph: {
    title: "TapeReader Research",
    description: "Read the record, not the legend.",
    url: "https://tapereader.us",
    siteName: "TapeReader",
    type: "website",
  },
  twitter: { card: "summary", title: "TapeReader Research", description: "Read the record, not the legend." },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-bg font-sans text-text antialiased">
        <HeaderVisibility>
          <Header />
          <WIPBanner />
        </HeaderVisibility>
        <main className="mx-auto max-w-6xl px-4 py-6">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
