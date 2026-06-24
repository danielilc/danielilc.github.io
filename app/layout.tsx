import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Danielius Ilčišin — Engineer, Programmer & Researcher",
  description:
    "MIT application portfolio connecting computer science, hardware engineering, and environmental research.",
  metadataBase: new URL("https://example.com"),
  robots: { index: true, follow: true },
  openGraph: {
    title: "Danielius Ilčišin — Engineering Portfolio",
    description:
      "Software, electronics, and environmental observation turned into testable systems.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080b0a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
