import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import { SiteShell } from "./components/site-shell";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
});

export const metadata: Metadata = {
  title: "Handyman Professionals and Construction LLC | Columbus, OH",
  description:
    "Professional handyman, home repair, installation, remodeling and construction services in Columbus and Central Ohio.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${oswald.variable}`}>
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
