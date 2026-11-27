import type { Metadata } from "next";
import { Instrument_Sans, Manrope, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const description =
  "Backend-focused software engineer (Laravel, PostgreSQL, Supabase) with full-stack and AI experience. Production work across startups and enterprise banking, and a first-author paper at IEEE ICDSG 2025.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Dafa Wahyu Ananta | Backend-Focused Software Engineer",
    template: "%s | Dafa Wahyu Ananta",
  },
  description,
  keywords: [
    "Dafa Wahyu Ananta",
    "backend engineer",
    "software engineer",
    "Laravel",
    "PostgreSQL",
    "Supabase",
    "machine learning",
    "Telkom University",
  ],
  authors: [{ name: "Dafa Wahyu Ananta" }],
  creator: "Dafa Wahyu Ananta",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Dafa Wahyu Ananta",
    title: "Dafa Wahyu Ananta | Backend-Focused Software Engineer",
    description,
    locale: "en_US",
    alternateLocale: ["id_ID"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dafa Wahyu Ananta | Backend-Focused Software Engineer",
    description,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // suppressHydrationWarning: skrip tema di <head> sengaja memasang
    // `data-theme` pada <html> sebelum React hidrasi, jadi atribut server dan
    // klien memang berbeda. Cakupannya hanya elemen ini, bukan isinya.
    // Variabel font dipasang di <html>, bukan <body>: token --font-display,
    // --font-body, dan --font-mono dari @theme dihitung di :root. Kalau
    // variabel next/font baru ada di <body>, token itu kosong di :root dan
    // seluruh situs jatuh ke font sistem.
    <html
      lang="en"
      suppressHydrationWarning
      className={`${instrumentSans.variable} ${manrope.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        {/*
          Tema dipasang sebelum render pertama. Kalau ini dikerjakan React,
          halaman sempat tergambar dengan tema salah lalu berkedip berganti.
          Tanpa pilihan tersimpan, atribut sengaja tidak dipasang sama sekali
          supaya @media (prefers-color-scheme) yang memutuskan.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("portfolio-theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`,
          }}
        />
        {/*
          framer-motion me-render initial style (opacity:0) di HTML server.
          Tanpa JS, konten akan tak terlihat — noscript ini mengembalikannya.
        */}
        <noscript>
          <style>{`[style*="opacity:0"],[style*="opacity: 0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        {children}
        {/*
          Vercel Web Analytics. Skripnya dimuat dari va.vercel-scripts.com,
          jadi origin itu harus ada di script-src pada next.config.ts —
          CSP memblokirnya tanpa error yang terlihat, datanya hanya tidak pernah masuk.
        */}
        <Analytics />
      </body>
    </html>
  );
}
