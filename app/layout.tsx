import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  // CUSTOMIZE: Update the name and description before deploying.
  title: "Your Name | Student Software Engineer",
  description:
    "A Lithuanian student building practical software for education, data, and engineering.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Your Name | Student Software Engineer",
    description:
      "Practical software projects across education, data, and engineering.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
