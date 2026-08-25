# Mini Markdown Renderer & Documentation Viewer

Aplikasi frontend modern, elegan, dan ringan berbasis **React + Vite + Tailwind CSS** untuk merender dan mengelola dokumentasi berbasis Markdown (`.md`) dengan tampilan standar dokumentasi modern tanpa ketergantungan runtime backend maupun database (**Single Deployment, Multi-Document Engine**).

---

## 🌟 Fitur Utama

- **Layout Berbasis Konteks (Wide vs Reading Layout)**:
  - **Wide Layout**: Digunakan pada *Documentation Hub (Home)* dan *Local Documentation Management (Admin)* untuk memaksimalkan ruang kerja dan kenyamanan navigasi tabel/kartu.
  - **Narrow Reading Layout**: Digunakan pada *Documentation Page* dan *User Reading Mode* untuk kenyamanan membaca optimal dengan batas lebar teks dan *Table of Contents (TOC)*.
- **Client-Side Pagination**:
  - **Home Page**: Menampilkan maksimal 6 kartu dokumentasi per halaman (grid 3 kolom × 2 baris pada desktop) dengan kontrol navigasi halaman yang responsif.
  - **Admin Documents**: Menampilkan maksimal 5 baris tabel per halaman dengan pagination otomatis.
- **Local Documentation Management (`/#/admin/documents`)**:
  - Panel GUI khusus lingkungan pengembangan lokal (`npm run dev`) untuk membuat, mengedit, dan menghapus dokumen Markdown (`public/docs/*.md`) serta memperbarui katalog `public/manifest.json` langsung dari browser.
  - Aman dan terisolasi: hanya aktif di lingkungan Vite dev server dan dihilangkan secara otomatis pada static build produksi (`npm run build`).
- **User Reading Mode (`/#/read/:slug`)**:
  - Mode fokus membaca khusus untuk dibagikan ke pengguna/klien yang menyembunyikan navigasi lintas dokumen (Semua Dokumen, Previous/Next, link beranda).
  - Dilengkapi tombol cepat *Salin Link Mode Baca* di setiap kartu beranda.
- **Markdown Rendering & Sanitasi Keamanan**:
  - Pipeline parsing aman: `Markdown → Marked.js → Highlight.js → DOMPurify Sanitization → React`.
  - **GitHub-style Callouts**: Mendukung alert `[!NOTE]`, `[!TIP]`, `[!WARNING]`, `[!IMPORTANT]`, `[!CAUTION]`.
  - **Custom Code Blocks**: Font **Source Code Pro**, syntax highlighting, dark theme, dan tombol interaktif *Copy to Clipboard*.
  - **Custom Inline Code**: Format visual lembut (*soft pink/purple*) dengan font monospace.
  - **Tabel Responsif**: Terbungkus container horizontal-scroll dan perataan kolom otomatis.
  - **Asset Gambar Fleksibel**: Mendukung gambar eksternal (CDN/S3/Cloudinary) dan gambar lokal relatif.
- **UI & UX Modern**:
  - Tipografi profesional font **General Sans** dan **Source Code Pro**.
  - **Dark / Light Mode**: Deteksi otomatis `prefers-color-scheme`, toggle instan, dan persistensi di `localStorage`.
  - **Table of Contents (TOC)**: Daftar isi otomatis dengan ScrollSpy (*IntersectionObserver*), smooth scroll, serta drawer slide-over untuk perangkat mobile.
  - **Reading Progress Bar & Floating Back to Top**: Indikator progres scroll dan tombol kembali ke atas.
  - **Toast Notifications**: Notifikasi fixed viewport pojok kanan atas untuk feedback instan.
  - **Standardized Footer**: Dilengkapi watermark nama pengembang dan tautan GitHub profile.
- **Zero Backend di Production**: 100% berkas statis (`dist/`) siap di-host di Vercel, Netlify, GitHub Pages, Nginx, Apache, atau shared hosting biasa.

---

## 🛠️ Tech Stack

- **Framework**: [React](https://react.dev/) (Komponen deklaratif & Hooks)
- **Build Tool**: [Vite](https://vite.dev/) (Lightning-fast HMR & static bundler)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Markdown Engine**: [Marked](https://marked.js.org/)
- **Syntax Highlighter**: [Highlight.js](https://highlightjs.org/)
- **HTML Sanitizer**: [DOMPurify](https://github.com/cure53/DOMPurify)

---

## 📁 Struktur Proyek

```text
markdown-renderer/
├── public/
│   ├── docs/                        # Berkas Markdown dokumentasi (.md)
│   │   ├── update-dashboard.md
│   │   ├── update-login.md
│   │   ├── update-payment.md
│   │   ├── pembaruan-fitur-halaman-products.md
│   │   ├── panduan-lengkap-project.md
│   │   └── documentation.md
│   ├── manifest.json                # Katalog metadata seluruh dokumen
│   └── favicon.svg                  # Favicon aplikasi
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx           # Navigasi atas, brand logo, & theme toggle
│   │   │   ├── Sidebar.jsx          # Sticky Desktop TOC & Mobile Drawer
│   │   │   └── PageLayout.jsx       # Layout pembungkus utama (Wide vs Reading) & Footer
│   │   ├── documentation/
│   │   │   ├── DocumentHeader.jsx   # Header judul, deskripsi, versi, penulis, tanggal
│   │   │   ├── DocumentList.jsx     # Grid 3-kolom kartu dokumentasi, search, & pagination
│   │   │   ├── DocumentNavigation.jsx # Tombol navigasi Sebelumnya / Selanjutnya
│   │   │   ├── MarkdownRenderer.jsx # Renderer HTML tersanitasi & delegasi tombol copy
│   │   │   └── TableOfContents.jsx  # Navigasi TOC & IntersectionObserver ScrollSpy
│   │   └── ui/
│   │       ├── BackToTop.jsx        # Tombol melayang Back to Top
│   │       ├── LoadingSkeleton.jsx  # Animasi skeleton saat memuat dokumen
│   │       ├── NotFound.jsx         # Tampilan 404 jika slug tidak ditemukan
│   │       ├── Pagination.jsx       # Komponen pagination reusable & accessible
│   │       ├── ReadingProgress.jsx  # Progress bar scroll di atas layar
│   │       └── ThemeToggle.jsx      # Tombol ganti tema Light / Dark
│   ├── hooks/
│   │   ├── useDocument.js           # Hook pemuatan dokumen dan metadata
│   │   ├── useRoute.js              # Hook reactive router client-side
│   │   └── useTheme.js              # Hook tema Light / Dark mode
│   ├── pages/
│   │   ├── HomePage.jsx             # Beranda Documentation Hub
│   │   ├── DocumentationPage.jsx   # Halaman pembaca dokumen
│   │   └── AdminPage.jsx           # Panel Manajemen Dokumentasi Lokal
│   ├── services/
│   │   ├── documentService.js       # Service fetch & parse markdown
│   │   └── manifestService.js       # Service manifest & local CRUD operations
│   ├── utils/
│   │   ├── markdown.js              # Parser Marked.js, Callouts, & DOMPurify
│   │   ├── readingTime.js           # Utilitas estimasi waktu baca
│   │   └── router.js                # Utilitas navigasi URL, mode detection, & history
│   ├── App.jsx                      # Root Router Switcher
│   ├── config.js                    # Konfigurasi branding
│   ├── main.jsx                     # Entry point React
│   └── styles.css                   # Tailwind CSS v4 & custom typography
├── vite-plugin-local-docs.js         # Plugin Vite Dev Server untuk CRUD lokal
├── index.html                       # Template HTML utama
├── package.json                     # Konfigurasi dependensi
└── vite.config.js                   # Konfigurasi Vite
```

---

## 🚀 Panduan Penggunaan & Pengembangan

### 1. Instalasi Dependensi
Pastikan [Node.js](https://nodejs.org/) (versi 18+) telah terpasang:
```bash
npm install
```

### 2. Menjalankan Server Development Lokal
```bash
npm run dev
```
Buka browser pada alamat `http://localhost:3000`.

---

## ⚙️ Local Documentation Management

Pada saat menjalankan `npm run dev`, Anda dapat mengelola seluruh berkas dokumentasi secara visual tanpa perlu mengedit file secara manual:

1. Buka rute **`http://localhost:3000/#/admin/documents`** atau klik tombol **"Kelola Dokumen"** di Navbar / Beranda.
2. Tambahkan dokumen baru (unggah file `.md` atau ketik langsung di editor), edit metadata & konten, atau hapus dokumen.
3. Perubahan akan langsung disimpan ke `public/docs/*.md` dan `public/manifest.json`.
4. Jalankan `npm run build` setelah selesai untuk memublikasikan hasil terbaru.

> **Catatan Keamanan:** Fitur manajemen ini hanya aktif di local development server. Pada build produksi (`npm run build`), endpoint dan fungsionalitas manajemen otomatis dinonaktifkan demi menjaga integritas aplikasi statis.

---

## 📦 Build & Deployment

### 1. Build untuk Production
Jalankan proses bundling:
```bash
npm run build
```
Hasil build berupa file statis murni siap deploy akan berada di direktori **`dist/`**.

### 2. Preview Hasil Build Lokal
```bash
npm run preview
```

### 3. Deploy ke Web Hosting
Salin seluruh berkas di dalam folder `dist/` ke penyedia hosting statis pilihan Anda (Vercel, Netlify, Cloudflare Pages, GitHub Pages, Apache, Nginx, cPanel `public_html`).

---

## 📄 Lisensi & Kredit

- **Author**: Muhammad Lutfi Wahid ([GitHub @Mhmmadlthfi](https://github.com/Mhmmadlthfi))
- **Lisensi**: MIT License
