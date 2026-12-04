import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope, Pinyon_Script } from "next/font/google";
import "./globals.css";

// next/font sirve las fuentes desde nuestro dominio y evita saltos de diseño.
// Ojo: renombra cada familia internamente, por eso los temas usan estas variables
// (--font-*) y nunca el nombre literal ("Pinyon Script").
const display = Pinyon_Script({
  variable: "--font-pinyon",
  weight: "400",
  subsets: ["latin"],
});

const serif = Cormorant_Garamond({
  variable: "--font-cormorant",
  weight: ["400", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
});

const sans = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // Base para las URL absolutas de las imágenes al compartir (WhatsApp necesita la dirección completa).
  // En Vercel se toma el dominio de producción; también se puede fijar con NEXT_PUBLIC_SITE_URL.
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : "http://localhost:3000"),
  ),
  title: "DEWA · Invitaciones cinematográficas",
  description: "Invitaciones digitales que se abren como una película.",
};

export const viewport: Viewport = {
  themeColor: "#0b1026",
  viewportFit: "cover", // permite usar env(safe-area-inset-*) en iPhone con notch
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${display.variable} ${serif.variable} ${sans.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
