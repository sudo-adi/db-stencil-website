import type { Metadata } from "next";
import { LenisProvider } from "@/components/LenisProvider";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DBStencil — Visual Database Schema Editor",
  description: "Design, visualize, and iterate on database schemas with a collaborative canvas. Export to SQL, DBML, and more.",
  keywords: ["database schema", "ERD", "DBML", "SQL", "schema editor", "database design"],
  openGraph: {
    title: "DBStencil — Visual Database Schema Editor",
    description: "Design, visualize, and iterate on database schemas with a collaborative canvas.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="noise-bg">
      <body
        className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <LenisProvider />
        {children}
      </body>
    </html>
  );
}
