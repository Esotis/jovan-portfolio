# Jovan Kirsten Anggata, Portfolio v2

Next.js 15 (App Router) + React 19 + TypeScript + framer-motion + react-icons + pdf.js.

    npm install
    npm run dev        # http://localhost:3000
    npm run build      # build produksi (semua halaman statis / SSG)
    npm start

Deploy: push ke GitHub lalu impor di Vercel (terdeteksi otomatis sebagai Next.js).

## Struktur
    src/
      app/                 Rute (App Router): layout, page (beranda), project/[slug] (detail), template (transisi),
                           not-found, sitemap, robots
      views/               Susunan halaman: HomeView, ProjectDetailView
      sections/            Hero, About, Experience, Projects, Skills, Services, Achievements, Contact
      components/layout/   Navbar, Footer, Loader, OceanBackground, AppShell, Decor, Particles, CursorGlow,
                           DepthGauge, ScrollProgress, BackToTop, PdfPages
      components/ui/       Reveal, Section, TechTag, Marquee, TiltImage, ImageSlider, MediaModal, CountUp,
                           SkillOrbit, OrgLogo
      hooks/               useTheme, useTyping, usePauseOffscreen
      utils/               techIcons, featureIcon, slugify, motionFeatures
      data/content.ts      SEMUA teks/data konten
      styles/              index.css (impor semua) + tokens, base, layout, components, background, hero, about,
                           experience, projects, skills, services, achievements, detail, contact, motion
      fonts/               Plus Jakarta Sans (self-host lewat next/font/local)
    public/img, public/docs, public/img/logos

## Mengubah konten
- Teks: `src/data/content.ts`.
- Logo tempat Experience: taruh di `public/img/logos/`, isi `logo: "/img/logos/nama.webp"` (tanpa logo = huruf inisial).
- PDF: taruh di `public/docs/`, isi `media: { src: "/docs/x.pdf", type: "pdf", label: "..." }`.
  Desktop memakai viewer bawaan browser; HP/layar sentuh memakai pdf.js (bisa di-scroll dan di-zoom).
- Screenshot proyek unggulan: isi `images: ["/img/..."]` pada `featured`.
- Domain: ganti `SITE` di `src/app/layout.tsx`, `sitemap.ts`, `robots.ts` bila domain berubah.

## Optimasi performa yang diterapkan
- Arsitektur: SSG, next/image (AVIF/WebP, responsif), next/font (self-host), LazyMotion, code splitting, hidrasi section bawah
  terpisah, `content-visibility: auto` (`styles/perf.css`), data detail proyek dipisah (`data/projectDetails.ts`).
- Partikel di Web Worker (OffscreenCanvas) lewat `utils/particleSim.ts` + `workers/particles.worker.ts`, fallback ke main thread.
- Tanpa baca layout saat scroll (Navbar = IntersectionObserver, TiltImage = cache + rAF); animasi kontinu hanya transform/opacity
  atau filter di compositor (DepthGauge, cincin foto, teks warna-warni `hue-rotate`); CountUp dan efek mengetik menulis langsung ke DOM.
- Tanpa `backdrop-filter`, tanpa animasi blur, cahaya kursor tanpa blend mode; kotak lapisan sinar dibuat pas dengan kerucutnya.
- Intro 1,8 dtk (kunjungan pertama); dilewati pada kunjungan ulang dalam sesi, mode hemat, atau reduced motion.
- PDF: dimuat saat dibuka, raster dibatasi (DPR 1,5, lebar maks 1600 px), memori kanvas dilepas. Aset WebP besar dikompres ulang.

## Tautan tambahan
- Tombol tautan di bawah deskripsi Experience/Education: isi `links: [{ label, url }]` pada item di `src/data/content.ts`.
- Chip artikel/publikasi di halaman detail proyek: isi `articles: [{ label, url }]` di `src/data/projectDetails.ts`.
- Tombol "Download" pada PDF adalah tautan HTML biasa (tetap bisa diklik walau JavaScript/jaringan lambat); modal dipanaskan saat pointer/sentuhan.

## Mode hemat otomatis (`data-lite`)
Aktif bila Data Saver menyala, RAM <= 4 GB, atau CPU <= 4 inti. Efek: tanpa partikel, cahaya kursor, loader, dan lapisan sinar
(glow lembut tetap ada); animasi gradien, cincin, orbit, dan marquee dimatikan. Paksa lewat URL: `/?fx=lite` atau `/?fx=full`.

## Tambahan terbaru
- Kotak dokumentasi API di halaman detail proyek: isi `apiDocs: { title, text, label, url, stats }` di `src/data/projectDetails.ts` (tampil sebagai kotak sorotan + chip "API docs").
- Teknologi baru ditambahkan di `src/utils/techIcons.tsx` (ikon), `src/data/content.ts` (`skills`), `src/sections/About.tsx` (marquee), dan `src/components/ui/SkillOrbit.tsx` (orbit).
- Menu hamburger (layar <= 860 px) beranimasi dengan CSS transform/opacity saja (ikon berubah menjadi X, item menu muncul bertahap); area di luar menu dan tombol Escape menutupnya. Dimatikan otomatis saat reduced motion.
