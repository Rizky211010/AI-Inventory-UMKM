import type { Metadata } from "next";
import "./globals.css";
import { IntegrationProvider } from "@/lib/providers/integration-provider";
import { AuthProvider } from "@/lib/auth/auth-context";

export const metadata: Metadata = {
  title: "Nusantara Vision - AI Inventory Platform",
  description:
    "Platform AI Vision untuk modernisasi warung Indonesia. Scan produk dengan kamera, catat penjualan otomatis dengan teknologi YOLO AI.",
  keywords:
    "warung, AI, YOLO, object detection, UMKM, Indonesia, computer vision, hackathon, nusantara vision",
  authors: [{ name: "Nusantara Vision Team" }],
  openGraph: {
    title: "Nusantara Vision - AI Inventory Platform",
    description:
      "Ekosistem AI terintegrasi untuk manajemen inventori modern",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-slate-950 text-slate-100 min-h-screen">
        <AuthProvider>
          <IntegrationProvider>
            {children}
          </IntegrationProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
