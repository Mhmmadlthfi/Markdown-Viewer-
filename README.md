# Mini Markdown Renderer & Documentation Viewer

Aplikasi web statis modern dan ringan untuk menampilkan satu atau beberapa file Markdown (`.md`) sebagai halaman dokumentasi yang bersih, nyaman dibaca, responsif, dan siap dideploy ke server web publik manapun tanpa ketergantungan runtime backend/database.

---

## Fitur Utama

- **Source of Truth**: Markdown murni (`.md`) yang dirender langsung di client-side.
- **Modern Typography & Styling**: Menggunakan font General Sans dengan visual hierarchy yang terstruktur.
- **Custom Markdown Elements**:
  - Heading dengan auto slug & anchor link.
  - Callout alerts bergaya GitHub (`[!NOTE]`, `[!TIP]`, `[!WARNING]`, `[!IMPORTANT]`, `[!CAUTION]`).
  - Inline code dengan background soft pink/purple.
  - Code blocks berbalut editor theme gelap lengkap dengan syntax highlighting multi-bahasa dan tombol **Copy to Clipboard**.
  - Tabel responsif dengan wrapper horizontal-scroll.
  - Task lists / Checkbox interaktif visual.
  - Image renderer dengan lazy-loading dan zoom preview.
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
│   │   ├── documentation.md       # File Markdown utama
│   │   └── images/                # Asset gambar dokumentasi
│   │       └── dashboard.svg
│   └── favicon.svg                # Favicon
├── src/
│   ├── config.js                  # Konfigurasi terpusat & metadata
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
└── README.md                      # Dokumentasi teknis proyek
```

---

## Panduan Penggunaan

### 1. Instalasi Dependensi
Pastikan [Node.js](https://nodejs.org/) (versi 18+) telah terpasang pada komputer Anda:
```bash
npm install
```

### 2. Menjalankan Server Development
Jalankan server lokal dengan fitur Hot Module Replacement (HMR):
```bash
npm run dev
```
Buka browser pada alamat `http://localhost:3000`.

---

## Kustomisasi & Konfigurasi

### Mengubah Konten Markdown
Edit file `public/docs/documentation.md`. Anda dapat menambahkan teks, heading, tabel, code block, dan alert callout.

### Menambahkan Gambar
1. Letakkan file gambar pada folder `public/docs/images/`.
2. Panggil gambar dari file Markdown:
```markdown
![Deskripsi Gambar](./docs/images/nama-gambar.png)
```

### Mengubah Metadata & Branding
Buka file [`src/config.js`](file:///F:/MARKDOWN-RENDERER/src/config.js):

```javascript
export const docConfig = {
  // Metadata Dokumen
  title: 'System Update v2.4.0',
  subtitle: 'Panduan Pembaruan & Dokumentasi Penyesuaian Sistem',
  author: 'Engineering Team',
  date: '25 Agustus 2026',
  version: 'v2.4.0',

  // Lokasi File Markdown
  markdownFile: './docs/documentation.md',

  // Branding Navbar
  brand: {
    name: 'DocViewer',
    tagline: 'Mini Markdown Renderer',
    logoText: 'DOCS',
  },

  // Toggle Fitur
  features: {
    showToc: true,
    showReadingProgress: true,
    showBackToTop: true,
    showReadingTime: true,
    enableCodeCopy: true,
    enableCallouts: true,
    enableHeadingAnchors: true,
  }
};
```

---

## Build & Deployment

### 1. Build untuk Production
Jalankan perintah build:
```bash
npm run build
```
Proses ini akan menghasilkan folder `dist/` yang berisi file statis yang telah dioptimalkan (HTML, CSS, JS ter-minify, dan folder `docs/`).

### 2. Preview Hasil Build
Untuk menguji hasil build secara lokal:
```bash
npm run preview
```

### 3. Deploy ke Web Server
Cukup salin / upload seluruh isi folder `dist/` ke web server publik Anda (misalnya ke `/var/www/html/docs/` atau root direktori). Tidak diperlukan Node.js maupun database di server production.

---

## Lisensi
MIT License. Dibuat untuk kebutuhan dokumentasi teknis yang cepat, elegan, dan mudah dikelola.
