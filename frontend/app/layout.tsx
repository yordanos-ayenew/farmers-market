import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Farmers Market | Local produce, pickup orders",
  description: "Browse fresh produce from local Ethiopian farmers and order for pickup.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
