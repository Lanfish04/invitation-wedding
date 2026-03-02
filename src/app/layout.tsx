import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wedding Invitation - Jihan & Malik",
  description: "You are invited to celebrate our wedding",
  openGraph: {
    title: "Wedding Invitation - Jihan & Malik",
    description: "You are invited to celebrate our wedding",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className="antialiased">{children}</body>
    </html>
  );
}
