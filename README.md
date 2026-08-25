# Mini Markdown Renderer & Documentation Viewer

Aplikasi web statis modern dan ringan untuk menampilkan banyak file Markdown (`.md`) sebagai portal dokumentasi yang bersih, nyaman dibaca, responsif, dan siap dideploy ke server web publik manapun tanpa ketergantungan runtime backend/database (**Single Deployment, Multiple Documents**).

---

## Fitur Utama

- **Multi-Document Engine & Dynamic Routing**:
  - Satu frontend untuk banyak file Markdown.
  - Setiap dokumen memiliki URL / slug sendiri (misal: `#/update-dashboard`, `#/update-login`, `#/update-payment`).
  - **Documentation Hub (Homepage)**: Beranda yang menampilkan katalog kartu seluruh dokumen lengkap dengan fitur pencarian instan (*live search*).
  - **Previous / Next Navigation**: Tombol navigasi sekuensial di bagian bawah dokumen.
  - **Custom 404 Page**: Tampilan ramah pengguna jika slug dokumen tidak ditemukan.
- **External & Local Image Support**:
  - Mendukung asset gambar eksternal (CDN/Cloudflare R2/S3/Cloudinary/Unsplash) langsung dari Markdown: `![Alt](https://...)`.
  - Mendukung asset gambar lokal relatif: `![Alt](./images/...)`.
  - Responsive image wrapper dengan efek zoom saat diklik.
- **Modern Typography & Styling**: Menggunakan font General Sans dengan visual hierarchy yang terstruktur.
- **Custom Markdown Elements**:
  - Heading dengan auto slug & anchor link.
  - Callout alerts bergaya GitHub (`[!NOTE]`, `[!TIP]`, `[!WARNING]`, `[!IMPORTANT]`, `[!CAUTION]`).
  - Inline code dengan background soft pink/purple.
  - Code blocks berbalut editor theme gelap lengkap dengan syntax highlighting multi-bahasa dan tombol **Copy to Clipboard**.
  - Tabel responsif dengan wrapper horizontal-scroll.
  - Task lists / Checkbox interaktif visual.
- **Daftar Isi Otomatis (TOC)**: Table of Contents otomatis dengan ScrollSpy (IntersectionObserver) dan smooth scrolling.
- **Dark Mode & Light Mode**: Toggle tema terintegrasi dengan deteksi `prefers-color-scheme` dan penyimpanan `localStorage`.
- **UX Enhancements**:
  - Indikator progress membaca di bagian atas layar.
  - Estimasi waktu baca (*Estimated Reading Time*).
  - Tombol floating *Back to Top*.
  - Drawer navigasi TOC untuk perangkat mobile / tablet.
  - Print-friendly stylesheet (`Ctrl + P`).
- **Zero Backend**: 100% file statis murni (`dist/`) yang dapat di-host di Nginx, Apache, Caddy, Vercel, Netlify, GitHub Pages, atau shared hosting biasa.

---

## Struktur Direktori

```text
markdown-renderer/
├── public/
│   ├── docs/
│   │   ├── update-dashboard.md    # Dokumen 1
│   │   ├── update-login.md        # Dokumen 2
│   │   ├── update-payment.md      # Dokumen 3
│   │   ├── documentation.md       # Dokumen sistem umum
│   │   └── images/                # Asset gambar lokal
│   │       └── dashboard.svg
│   ├── manifest.json              # Manifest katalog seluruh dokumen
│   └── favicon.svg                # Favicon aplikasi
├── src/
│   ├── config.js                  # Konfigurasi branding & toggle fitur
│   ├── router.js                  # Client-side router & manifest parser
│   ├── navigation.js              # Previous/Next, Hub view, 404 handler
│   ├── main.js                    # Entry point aplikasi
│   ├── markdown.js                # Parser Marked.js, Callouts & DOMPurify
│   ├── theme.js                   # Manajemen Light/Dark Mode
│   ├── toc.js                     # Generator Table of Contents & ScrollSpy
│   ├── code-copy.js               # Handler Copy Code to Clipboard
│   ├── reading-time.js            # Kalkulasi estimasi waktu baca
│   ├── progress.js                # Progress bar & Back-to-Top
│   └── styles.css                 # Tailwind CSS v4 & custom typography
├── index.html                     # Template HTML utama
├── package.json                   # Dependensi & NPM scripts
├── vite.config.js                 # Konfigurasi build Vite
├── PRD.md                         # Dokumen PRD
├── improvement.md                 # Dokumen spesifikasi multi-document
└── README.md                      # Dokumentasi teknis proyek
```

---

## Panduan Penggunaan

### 1. Instalasi Dependensi
Pastikan [Node.js](https://nodejs.org/) (versi 18+) telah terpasang:
```bash
npm install
```

### 2. Menjalankan Server Development
```bash
npm run dev
```
Buka browser pada alamat `http://localhost:3000`.

---

## Developer Workflow: Menambahkan Dokumentasi Baru

Untuk menambahkan dokumen baru tanpa perlu mengubah kode frontend:

1. **Buat file Markdown baru** di folder `public/docs/`, contoh: `public/docs/update-fitur-baru.md`.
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
3. Dokumen otomatis muncul di Documentation Hub dan dapat diakses langsung via URL `#/update-fitur-baru`!

---

## Penggunaan Gambar (Local & External)

### 1. Gambar Eksternal (CDN / Cloud Storage)
```markdown
![Architecture Diagram](https://cdn.example.com/images/architecture.webp)
```

### 2. Gambar Lokal
```markdown
![Dashboard Preview](./images/dashboard.svg)
```

---

## Build & Deployment

### 1. Build untuk Production
```bash
npm run build
```
Menghasilkan folder `dist/` yang self-contained.

### 2. Deploy ke Static Web Server
Salin seluruh isi folder `dist/` ke web server publik (Nginx, Apache, Vercel, Netlify, atau GitHub Pages). Tidak memerlukan runtime Node.js atau database.

---

## Lisensi
MIT License.
