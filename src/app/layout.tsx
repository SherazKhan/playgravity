import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gravity RSS",
  description: "A minimalist, state-of-the-art RSS reader.",
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
