import type { Metadata } from "next";
import { Sora, Inter } from "next/font/google";
import "./globals.css";
import Preloader from "@/components/Preloader";
import ScrollProgress from "@/components/ScrollProgress";
import CursorGlow from "@/components/CursorGlow";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600"],
  display: "swap",
});

const siteUrl = "https://mohalfansyaifullah.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Moh. Alfan Syaifullah — Front-End Developer & UI/UX Designer",
    template: "%s | Moh. Alfan Syaifullah",
  },
  description:
    "Portofolio profesional Moh. Alfan Syaifullah, Front-End Developer & UI/UX Designer yang berfokus pada pixel-perfect design, kode terstruktur, dan solusi enterprise seperti SiStok Pro, MailFlow Pro, Lapor Pak, Puskesmas Hub, dan Neo-Finance.",
  keywords: [
    "Moh Alfan Syaifullah",
    "Front-End Developer",
    "UI/UX Designer",
    "Next.js Developer",
    "React Developer Indonesia",
    "Portfolio Developer",
  ],
  authors: [{ name: "Moh. Alfan Syaifullah" }],
  creator: "Moh. Alfan Syaifullah",
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: siteUrl,
    title: "Moh. Alfan Syaifullah — Front-End Developer & UI/UX Designer",
    description:
      "Portofolio profesional yang menampilkan proyek enterprise, sertifikasi, dan keahlian teknis di bidang pengembangan front-end modern.",
    siteName: "Moh. Alfan Syaifullah Portfolio",
    images: [
      {
        url: "/images/profile-photo.png",
        width: 1246,
        height: 864,
        alt: "Moh. Alfan Syaifullah",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Moh. Alfan Syaifullah — Front-End Developer & UI/UX Designer",
    description:
      "Portofolio profesional Front-End Developer & UI/UX Designer, berfokus pada solusi enterprise dan desain pixel-perfect.",
    images: ["/images/profile-photo.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${sora.variable} ${inter.variable}`}>
      <body className="relative min-h-screen overflow-x-hidden bg-base-950 font-body antialiased">
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 bg-grid-pattern bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_top,black_0%,transparent_70%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed -top-40 left-1/2 z-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-cyan-glow/10 blur-[120px]"
        />
        <Preloader />
        <ScrollProgress />
        <CursorGlow />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
