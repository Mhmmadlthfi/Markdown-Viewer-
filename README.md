# Mini Markdown Renderer & Documentation Viewer

Aplikasi web portal dokumentasi statis yang modern, elegan, dan ringan berbasis **React.js + Vite + Tailwind CSS v4**. Dirancang untuk menyajikan banyak berkas Markdown (`.md`) dengan tampilan standar dokumentasi modern tanpa ketergantungan runtime backend maupun database (**Single Deployment, Multi-Document Engine**).

---

## 🌟 Fitur Utama

- **React Component Architecture**:
  - Arsitektur modular berbasis komponen deklaratif, custom hooks (`useDocument`, `useTheme`, `useRoute`), dan services.
  - Bebas manipulasi DOM manual string HTML; seluruh interaktivitas dikelola secara reaktif dan aman oleh React.
- **Multi-Document Catalog & Dynamic Routing**:
  - Satu instalasi frontend dapat menangani banyak berkas Markdown sekaligus.
  - Setiap dokumen memiliki URL / slug unik (misal: `#/update-dashboard`, `#/update-login`, `#/update-payment`).
  - **Local Documentation Management (`#/admin/documents`)**: Panel antarmuka grafis di local development (`npm run dev`) untuk membuat, mengedit, dan menghapus dokumen Markdown serta katalog `manifest.json` langsung dari browser.
  - **User Reading Mode (`#/read/:slug`)**: Mode fokus membaca untuk pengguna/klien yang menyembunyikan navigasi lintas dokumen (Semua Dokumen, Previous/Next) sehingga klien fokus membaca dokumen yang dibagikan.
  - **Documentation Hub (Beranda)**: Menampilkan katalog kartu seluruh dokumen lengkap dengan fitur penyaringan langsung (*live search*).
  - **Previous / Next Navigation**: Kartu navigasi halaman sekuensial otomatis di bagian bawah dokumen pada mode developer.
  - **Custom 404 Page**: Halaman informatif yang ramah jika slug dokumen tidak ditemukan.
- **Rendering Markdown & Keamanan**:
  - Pipeline parsing aman: `Markdown → Marked.js → Highlight.js → DOMPurify Sanitization → React`.
  - **GitHub-style Callouts**: Mendukung alert `[!NOTE]`, `[!TIP]`, `[!WARNING]`, `[!IMPORTANT]`, `[!CAUTION]`.
  - **Custom Inline Code**: Format visual lembut (*soft pink/purple*) dengan font monospace.
  - **Code Editor Blocks**: Latar gelap konsisten, indikator badge bahasa pemrograman, dan tombol **Copy to Clipboard** interaktif.
  - **Tabel Responsif**: Terbungkus container horizontal-scroll dan perataan kolom otomatis.
  - **Asset Gambar Fleksibel**: Mendukung gambar eksternal (CDN/Cloudflare R2/S3/Cloudinary) dan gambar lokal relatif dengan zoom preview.
- **UI & UX Modern**:
  - Tipografi profesional menggunakan font **General Sans** dengan fallback solid.
  - **Dark / Light Mode**: Deteksi otomatis `prefers-color-scheme`, toggle instan, dan persistensi di `localStorage`.
  - **Table of Contents (TOC)**: Daftar isi otomatis dengan ScrollSpy (*IntersectionObserver*), smooth scroll, serta drawer slide-over untuk perangkat mobile.
  - **Reading Progress Bar & Floating Back to Top**: Indikator progres membaca di bagian atas layar dan tombol kembali ke atas.
  - **Print Stylesheet**: Layout ramah cetak saat mencetak dokumen (`Ctrl + P`).
- **Zero Backend / Serverless**: 100% berkas statis (`dist/`) yang siap di-host di Nginx, Apache, Caddy, Vercel, Netlify, GitHub Pages, atau shared hosting biasa.

---

## 📁 Struktur Proyek

```text
markdown-renderer/
├── public/
│   ├── docs/
│   │   ├── update-dashboard.md      # Contoh dokumen: Update Dashboard & Metrik
│   │   ├── update-login.md          # Contoh dokumen: Pembaruan Autentikasi
│   │   ├── update-payment.md        # Contoh dokumen: Integrasi Payment Gateway
│   │   ├── documentation.md         # Contoh dokumen: Dokumentasi Sistem Umum
│   │   └── images/                  # Asset gambar lokal
│   │       └── dashboard.svg
│   ├── manifest.json                # Manifest katalog seluruh dokumen
│   └── favicon.svg                  # Favicon aplikasi
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx           # Navigasi atas, brand, tombol kembali, theme toggle
│   │   │   ├── Sidebar.jsx          # Sticky Desktop TOC & Mobile Drawer
│   │   │   └── PageLayout.jsx       # Layout pembungkus utama & footer
│   │   ├── documentation/
│   │   │   ├── DocumentHeader.jsx   # Header judul, deskripsi, versi, penulis, tanggal
│   │   │   ├── DocumentList.jsx     # Grid kartu dokumentasi & live search filter
│   │   │   ├── DocumentNavigation.jsx # Tombol navigasi Previous / Next
│   │   │   ├── MarkdownRenderer.jsx # Renderer HTML tersanitasi & delegasi tombol copy
│   │   │   └── TableOfContents.jsx  # Navigasi TOC & IntersectionObserver ScrollSpy
│   │   └── ui/
│   │       ├── BackToTop.jsx        # Tombol melayang Back to Top
│   │       ├── LoadingSkeleton.jsx  # Skeleton animasi saat memuat dokumen
│   │       ├── NotFound.jsx         # Tampilan 404 jika slug tidak ditemukan
│   │       ├── ReadingProgress.jsx  # Progress bar scroll di atas layar
│   │       └── ThemeToggle.jsx      # Tombol ganti tema Light / Dark
│   ├── hooks/
│   │   ├── useDocument.js           # Hook pemuatan manifest, file markdown, & metadata
│   │   ├── useRoute.js              # Hook reactive router client-side
│   │   └── useTheme.js              # Hook manajemen tema Light / Dark mode
│   ├── services/
│   │   ├── documentService.js       # Service fetch & parse berkas markdown
│   │   └── manifestService.js       # Service fetch & cache manifest.json
│   ├── utils/
│   │   ├── markdown.js              # Parser Marked.js, Callouts, & DOMPurify
│   │   ├── readingTime.js           # Utilitas kalkulasi estimasi waktu baca
│   │   └── router.js                # Utilitas rute, slug extractor, & pushState
│   ├── App.jsx                      # Root Router Switcher (HomePage / DocumentationPage)
│   ├── config.js                    # Konfigurasi branding & toggle fitur
│   ├── main.jsx                     # React entry point mounting ke #root
│   └── styles.css                   # Tailwind CSS v4 & custom typography
├── index.html                       # Template HTML utama
├── package.json                     # Dependensi & NPM scripts
├── vite.config.js                   # Konfigurasi build Vite + React + Tailwind
├── PRD.md                           # Dokumen spesifikasi awal
├── improvement.md                   # Dokumen spesifikasi migrasi React & multi-doc
└── README.md                        # Dokumentasi teknis proyek
```

---

## 🚀 Panduan Penggunaan

### 1. Instalasi Dependensi
Pastikan [Node.js](https://nodejs.org/) (versi 18+) telah terpasang pada komputer Anda:
```bash
npm install
```

### 2. Menjalankan Server Development
Jalankan server lokal dengan Hot Module Replacement (HMR):
```bash
npm run dev
```
Buka browser pada alamat `http://localhost:3000`.

---

## ✍️ Workflow Developer: Menambahkan Dokumen Baru

Menambahkan dokumen baru sangat mudah dan **tidak memerlukan perubahan kode frontend**:

1. **Buat file Markdown baru** di folder `public/docs/`, misal `public/docs/update-fitur-baru.md`.
2. **Daftarkan dokumen pada `public/manifest.json`**:
```json
{
  "slug": "update-fitur-baru",
  "file": "./docs/update-fitur-baru.md",
  "title": "Pembaruan Fitur Baru",
  "description": "Ringkasan penyesuaian dan fitur baru sistem.",
  "date": "25 Agustus 2026",
  "version": "v2.5.0",
  "author": "Product Team",
  "category": "Feature"
}
```
3. Dokumen baru akan otomatis tampil pada katalog **Documentation Hub** dan dapat langsung diakses melalui URL `#/update-fitur-baru`.

---

## 🖼️ Penggunaan Gambar (Local & External)

Dokumentasi mendukung gambar lokal maupun eksternal:

### 1. Gambar Eksternal (CDN / Cloud Storage / Unsplash)
```markdown
![Diagram Arsitektur](https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000)
```

### 2. Gambar Lokal
Letakkan gambar di `public/docs/images/`, lalu panggil secara relatif:
```markdown
![Pratinjau Dashboard](./images/dashboard.svg)
```

---

## 📦 Build & Deployment

### 1. Build untuk Production
Jalankan perintah build:
```bash
npm run build
```
Proses ini menghasilkan folder `dist/` yang berisi seluruh aset statis siap saji (HTML, CSS, JS ter-minify, dan folder `docs/`).

### 2. Preview Hasil Build Lokal
```bash
npm run preview
```

### 3. Deploy ke Web Server
Salin seluruh isi folder `dist/` ke web server publik (Nginx, Apache, Caddy, Vercel, Netlify, GitHub Pages, atau shared hosting). Tidak diperlukan Node.js maupun database di server production.

---

## 📄 Lisensi
MIT License. Dibuat untuk kebutuhan dokumentasi teknis sistem yang cepat, elegan, dan mudah dikelola.
