import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata = {
  title: "1LS - NFT Russian Roulette Marketplace",
  description: "Experience the ultimate thrill with our NFT-powered Russian Roulette game. Collect rare items, take risks, and win big.",
  keywords: "NFT, Russian Roulette, Gaming, Marketplace, Blockchain, Ethereum",
  authors: [{ name: "1LS Team" }],
  openGraph: {
    title: "1LS - NFT Russian Roulette Marketplace",
    description: "Experience the ultimate thrill with our NFT-powered Russian Roulette game.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
