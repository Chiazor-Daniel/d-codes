import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VidSolve - Find the Perfect Video Solution",
  description: "AI-powered video curation that delivers the single best video to solve your problem.",
  keywords: ["video search", "AI", "learning", "tutorials", "problem solving"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
