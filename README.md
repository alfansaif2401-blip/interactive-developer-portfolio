# Portofolio Moh. Alfan Syaifullah

Website portofolio pribadi — Front-End Developer & UI/UX Designer. Dibangun dengan Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion, dan Lucide React.

## 🚀 Menjalankan Proyek Secara Lokal

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

Untuk build production:

```bash
npm run build
npm run start
```

## 📁 Struktur Proyek

```
portfolio-website/
├── app/
│   ├── layout.tsx        # Root layout + metadata SEO
│   ├── page.tsx           # Merangkai seluruh section
│   └── globals.css        # Global styles & utility classes
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Projects.tsx
│   ├── Certificates.tsx
│   ├── CertificateModal.tsx
│   ├── Contact.tsx
│   └── Footer.tsx
├── lib/
│   └── data.ts             # Data proyek & sertifikat
├── types/
│   └── index.ts             # Tipe TypeScript
└── public/
    ├── CV_Moh_Alfan_Syaifullah.pdf
    └── images/
```

## ⚠️ PENTING: Ganti Aset Placeholder

Karena hanya foto profil formal yang tersedia saat proyek ini dibuat, file-file berikut adalah **placeholder bergambar** yang dibuat secara otomatis dan **wajib Anda ganti** dengan file asli sebelum deploy ke produksi:

| File | Deskripsi | Aksi |
|---|---|---|
| `public/images/cert-skillspace.webp` | Sertifikat SkillSpace | Ganti dengan scan/export asli |
| `public/images/cert-dicoding.webp` | Sertifikat Dicoding | Ganti dengan scan/export asli |
| `public/images/project-sistok-pro.webp` | Mockup SiStok Pro | Ganti dengan screenshot proyek asli |
| `public/images/project-mailflow-pro.webp` | Mockup MailFlow Pro | Ganti dengan screenshot proyek asli |
| `public/images/project-lapor-pak.webp` | Mockup Lapor Pak | Ganti dengan screenshot proyek asli |
| `public/images/project-puskesmas-hub.webp` | Mockup Puskesmas Hub | Ganti dengan screenshot proyek asli |
| `public/images/project-neo-finance.webp` | Mockup Neo-Finance | Ganti dengan screenshot proyek asli |
| `public/CV_Moh_Alfan_Syaifullah.pdf` | CV | Ganti dengan file CV PDF asli Anda |

Foto profil (`public/images/profile-photo.png`) sudah menggunakan foto asli yang Anda unggah dan **tidak perlu diganti**.

Cukup timpa (overwrite) file-file di atas dengan nama file yang **persis sama** — seluruh kode sudah mereferensikan path tersebut, jadi tidak perlu mengubah satu baris kode pun.

## 🔗 Link Eksternal yang Perlu Disesuaikan

Beberapa tautan masih berupa placeholder dan perlu Anda perbarui secara manual:

- `components/Hero.tsx` & `components/Contact.tsx` — tautan GitHub & LinkedIn (`https://github.com/`, `https://linkedin.com/`)
- `components/Contact.tsx` — alamat email kerja (`mailto:alfan.syaifullah@example.com`)
- `lib/data.ts` — `liveUrl` & `githubUrl` pada setiap proyek (saat ini `#`)
- `app/layout.tsx` — `siteUrl` untuk metadata Open Graph

## ✨ Fitur Animasi & Interaksi (Upgrade Terbaru)

- **Preloader "Wow Moment"** — animasi nama muncul huruf per huruf dengan progress bar, ditutup dengan efek tirai (curtain reveal) yang terbuka ke Hero. Hanya tampil sekali per sesi (`sessionStorage`).
- **Particle Network Background** — jaringan partikel animasi di Hero yang bereaksi terhadap gerakan mouse (`components/ParticleField.tsx`), dinonaktifkan otomatis jika `prefers-reduced-motion` aktif.
- **Split-Text Headline** — judul Hero animasi huruf per huruf dengan easing profesional, tersinkronisasi dengan preloader.
- **Magnetic Buttons** — tombol "Lihat Proyek" & "Unduh CV" mengikuti gerakan kursor secara halus (`components/Magnetic.tsx`).
- **3D Tilt Project Cards** — kartu proyek miring mengikuti posisi mouse dengan efek glare/kilau (`components/Projects.tsx`).
- **Sidebar Navigasi Proyek** — dock mengambang di sisi kanan (desktop) / tombol mengambang (mobile) yang membuka panel berisi thumbnail seluruh proyek; klik salah satu akan scroll otomatis ke kartu proyek terkait dan memberi efek highlight glow (`components/ProjectSidebar.tsx`).
- **Scroll Progress Bar** — indikator progres scroll tipis di bagian atas halaman.
- **Cursor Glow** — efek cahaya lembut mengikuti kursor (khusus desktop dengan mouse presisi).
- **Animated Stats Counter** — angka statistik di About section (jumlah proyek, teknologi, sertifikat) melakukan animasi hitung naik saat masuk viewport (`components/CountUp.tsx`).
- **Scroll-to-Top Button** — tombol mengambang muncul setelah scroll melewati Hero.

Semua animasi menghormati preferensi `prefers-reduced-motion` pengguna.

## 🎨 Tema Desain

- **Warna dasar**: Deep Slate/Charcoal `#030712`
- **Aksen**: Electric Cyan `#00E5FF`
- **Gaya**: Glassmorphism dengan `backdrop-blur`, border tipis semi-transparan, dan subtle glow
- **Font**: Sora (display) & Inter (body), dimuat via `next/font/google`

## 🛠️ Tech Stack

- Next.js 14+ (App Router, TypeScript)
- Tailwind CSS
- Framer Motion
- Lucide React
