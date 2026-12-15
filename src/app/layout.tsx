import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "A Letter for Celin — From Vinzee",
  description:
    "An intimate, interactive floral invitation and personal letter written by Vinzee for Celin.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#FFF9F2",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=DM+Sans:wght@400;500;600&family=Great+Vibes&display=swap"
        />
      </head>
      <body className="min-h-full bg-[#FFF9F2] text-[#3D2C2E] font-sans selection:bg-[#F4DCE1] selection:text-[#814C5A] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
