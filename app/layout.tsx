import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { WishlistProvider } from "./context/WishlistContext";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["200", "300", "400"],
});

export const metadata: Metadata = {
  title: "Royal Porcelain",
  description: "Crafted for the moments that matter",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        <WishlistProvider>
          <Header />
          <main className="overflow-x-hidden">{children}</main>
          <Footer />
        </WishlistProvider>
      </body>
    </html>
  );
}
