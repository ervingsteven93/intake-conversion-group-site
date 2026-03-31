import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Intake Conversion Group",
  description: "PI Intake Conversion Audit landing page",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}