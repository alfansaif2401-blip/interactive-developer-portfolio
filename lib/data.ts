import { Project, Certificate } from "@/types";

export const PROJECTS: Project[] = [
  {
    id: "sistok-pro",
    title: "SiStok Pro",
    subtitle: "Sistem Inventori & Logistik Terintegrasi",
    challenge:
      "Tim gudang kesulitan memantau stok kritis dan distribusi barang secara real-time di berbagai gudang.",
    solution:
      "Membangun dashboard dengan visualisasi distribusi barang berbasis chart interaktif, pemantauan stok kritis, log aktivitas logistik terbaru, dan sistem multi-role termasuk akses Super Admin.",
    image: "/images/project-sistok-pro.webp",
    tech: ["Next.js", "Tailwind", "Flask", "MySQL", "Chart.js"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: "mailflow-pro",
    title: "MailFlow Pro",
    subtitle: "Sistem Manajemen Surat Enterprise",
    challenge:
      "Proses administrasi surat masuk dan keluar dilakukan manual, rentan hilang, dan sulit diarsipkan secara konsisten.",
    solution:
      "Mengintegrasikan manajemen Surat Masuk & Keluar, arsip dengan kapasitas penyimpanan cloud otomatis, ringkasan aktivitas terbaru, serta aksi cepat pembuatan dokumen yang instan dan aman.",
    image: "/images/project-mailflow-pro.webp",
    tech: ["Next.js", "Tailwind", "Flask", "MySQL"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: "lapor-pak",
    title: "Lapor Pak",
    subtitle: "Complaint Management System",
    challenge:
      "Warga tidak memiliki kanal terpusat untuk melaporkan masalah administratif lokal secara transparan.",
    solution:
      "Mengembangkan sistem pelaporan multi-role dengan monitoring real-time yang memungkinkan setiap laporan terlacak dari pengajuan hingga penyelesaian.",
    image: "/images/project-lapor-pak.webp",
    tech: ["Next.js", "Tailwind", "Flask", "MySQL"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: "puskesmas-hub",
    title: "Puskesmas Hub",
    subtitle: "Integrated Health Management Dashboard",
    challenge:
      "Data medis dari berbagai unit puskesmas tersebar dan sulit dianalisis untuk pengambilan keputusan cepat.",
    solution:
      "Merancang dashboard intelijen kesehatan terintegrasi yang menyederhanakan pelaporan data medis kompleks menjadi visual yang mudah dipahami.",
    image: "/images/project-puskesmas-hub.webp",
    tech: ["Next.js", "Tailwind", "Flask", "MySQL", "Chart.js"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: "neo-finance",
    title: "Neo-Finance Portfolio & Analytics",
    subtitle: "Platform Analisis Finansial",
    challenge:
      "Pengguna membutuhkan cara intuitif untuk memantau performa portofolio finansial dengan data yang dinamis.",
    solution:
      "Membangun platform analisis finansial dengan visualisasi data mendalam, grafik analitik interaktif, dan pengalaman eksplorasi data yang responsif.",
    image: "/images/project-neo-finance.webp",
    tech: ["Next.js", "Tailwind", "Chart.js"],
    liveUrl: "#",
    githubUrl: "#",
  },
];

export const CERTIFICATES: Certificate[] = [
  {
    id: "petik-jombang",
    type: "academic",
    title: "Lulusan Terbaik ke-2 (IPK Tertinggi ke-2)",
    issuer: "PeTIK Jombang",
    date: "2026",
    description:
      "Penghargaan atas dedikasi akademik di bidang Teknologi Informasi dan Komunikasi, diraih melalui konsistensi prestasi selama masa studi.",
  },
  {
    id: "skillspace",
    type: "certificate",
    title: "Certificate of Completion — Scholarship Course",
    issuer: "SkillSpace (PT Jalur Cerdas Internasional)",
    date: "Juni 2026",
    description:
      "Sertifikat penyelesaian program beasiswa kursus profesional dari SkillSpace.",
    image: "/images/cert-skillspace.webp",
  },
  {
    id: "dicoding",
    type: "certificate",
    title: "Introduction to Financial Literacy",
    issuer: "Dicoding Academy",
    date: "18 Mei 2026",
    description:
      "Sertifikat kompetensi teknis dalam pemahaman dasar literasi finansial dari Dicoding Academy.",
    image: "/images/cert-dicoding.webp",
    credentialId: "72ZDJMOY6ZYW",
    verifyUrl: "https://dicoding.com/certificates/72ZDJMOY6ZYW",
  },
];
