import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "BlueTide Swim Studio",
  description:
    "BlueTide Swim Studio offers modern swim coaching, private lessons, and confidence-building water programs for children and adults.",
  openGraph: {
    title: "BlueTide Swim Studio",
    description:
      "Professional swim coaching with a calm, modern approach for families, beginners, and improving athletes.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-white font-sans text-navy antialiased">{children}</body>
    </html>
  );
}
