import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RESUME STUDIO — 3D Spatial Resume Design Platform",
  description:
    "Discover 12 architectural resume templates, drop them onto a 3D designer workbench, refine with AI, and export crisp A4/Letter PDFs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Playfair+Display:wght@500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap"
        />
      </head>
      <body className="min-h-screen bg-[#0C0C0C] font-sans text-[#D7E2EA] antialiased selection:bg-[#BBCCD7] selection:text-[#0C0C0C]">
        {children}
      </body>
    </html>
  );
}
