import type { Metadata } from "next";
import { Gabarito, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import SiteNav from "@/components/SiteNav";

const gabarito = Gabarito({
  subsets: ["latin"],
  variable: "--font-gabarito",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "HoLV Guide: Harvest Moon Hero of Leaf Valley",
  description: "Panduan lengkap bermain Harvest Moon: Hero of Leaf Valley.",
};

// Dijalankan sebelum halaman tampil supaya warna musim tersimpan tidak berkedip.
const seasonScript = `try{var s=localStorage.getItem("holv-season");if(s==="spring"||s==="summer"||s==="fall"||s==="winter"){document.documentElement.dataset.season=s}}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      data-season="spring"
      suppressHydrationWarning
      className={`${gabarito.variable} ${sourceSerif.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: seasonScript }} />
      </head>
      <body className="min-h-screen font-sans antialiased">
        <a href="#isi" className="skip-link">
          Lewati ke konten
        </a>
        <SiteNav />
        <main id="isi" className="px-5 pb-24 pt-8 sm:px-8 lg:ml-72 lg:px-14 lg:pt-14">
          <div className="mx-auto max-w-5xl">{children}</div>
        </main>
      </body>
    </html>
  );
}
