import type { Metadata } from "next";
import { Noto_Serif, Manrope } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const notoSerif = Noto_Serif({
  variable: "--font-noto-serif",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://grovestudio.example.com"),
  title: {
    template: "%s | Grove Studio",
    default: "Grove Studio | Bespoke Carpentry & Custom Woodwork",
  },
  description:
    "Grove Studio crafts bespoke furniture, custom cabinetry, and architectural woodwork for homes and spaces that demand the extraordinary. Handcrafted to order.",
  keywords: [
    "bespoke carpentry",
    "custom furniture",
    "handcrafted woodwork",
    "custom cabinetry",
    "architectural millwork",
    "luxury furniture",
    "carpenter studio",
    "wood furniture",
  ],
  openGraph: {
    title: "Grove Studio | Bespoke Carpentry & Custom Woodwork",
    description:
      "Handcrafted furniture, cabinetry, and architectural woodwork built to last a lifetime.",
    url: "https://grovestudio.example.com",
    siteName: "Grove Studio",
    images: [
      {
        url: "https://images.unsplash.com/photo-1588854337236-6889d631faa8?q=80&w=2000",
        width: 2000,
        height: 1333,
        alt: "Grove Studio — artisan carpenter at work",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Grove Studio | Bespoke Carpentry",
    description: "Handcrafted furniture and woodwork built to last a lifetime.",
    images: [
      "https://images.unsplash.com/photo-1588854337236-6889d631faa8?q=80&w=2000",
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${notoSerif.variable} ${manrope.variable} min-h-full flex flex-col bg-background text-on-surface font-body`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
