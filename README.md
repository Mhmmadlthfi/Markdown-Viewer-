# Mini Markdown Renderer & Documentation Viewer

Aplikasi web untuk merender, membaca, dan mengelola berkas dokumentasi Markdown (`.md`) secara multi-dokumen tanpa memerlukan database maupun server backend di lingkungan produksi (**Single Deployment, Multi-Document Engine**). Proyek ini dirancang untuk menyajikan dokumentasi teknis, catatan rilis, dan panduan sistem melalui antarmuka web statis yang efisien.

---

## 🎯 Fungsi & Kegunaan Aplikasi

Aplikasi ini mengatasi kebutuhan pembuatan portal dokumentasi yang dapat menampung banyak berkas Markdown sekaligus dengan alur kerja yang sederhana:

1. **Penyajian Dokumentasi Multi-Berkas**: Mengubah puluhan hingga ratusan file Markdown di folder `public/docs/` menjadi portal dokumentasi terstruktur yang dikatalogkan melalui `public/manifest.json`.
2. **Dua Mode Pembacaan (Developer Mode vs User Reading Mode)**:
   - **Developer Mode (`/#/:slug`)**: Menyajikan dokumentasi dengan navigasi lengkap (daftar seluruh dokumen, navigasi Sebelumnya/Selanjutnya, dan bilah pencarian).
   - **User Reading Mode (`/#/read/:slug`)**: Mode fokus untuk dibagikan kepada klien atau pengguna akhir dengan menyembunyikan navigasi lintas dokumen agar pembaca fokus pada dokumen yang dimaksud.
3. **Pengelolaan Dokumen Lokal (Local GUI Management)**: Memudahkan pengembang mengelola berkas Markdown (Create, Edit, Delete) dan katalog `manifest.json` langsung melalui antarmuka browser saat server pengembangan lokal dijalankan.
4. **Pemisahan Layout Berdasarkan Konteks**:
   - **Wide Layout**: Digunakan pada Beranda (Documentation Hub) dan Panel Manajemen untuk ruang pandang tabel dan kartu yang leluasa.
   - **Narrow Reading Layout**: Digunakan pada halaman pembacaan dokumen dengan batas lebar teks dan *Table of Contents* (TOC) yang nyaman untuk membaca.

---

## ⚙️ Cara Kerja & Arsitektur Sistem

- **Routing Berbasis Hash (`HashRouter`)**: Menggunakan hash URL (`#/`, `#/documentation`, `#/read/documentation`, `#/admin/documents`) sehingga aplikasi dapat berjalan di berbagai lingkungan hosting statis (termasuk subdirektori seperti GitHub Pages) tanpa memerlukan konfigurasi URL rewrite di web server.
- **Pipeline Rendering Markdown**:
  - Berkas `.md` dimuat secara asinkron menggunakan Fetch API.
  - Teks Markdown diparsing oleh **Marked.js** dengan renderer kustom untuk heading anchor, tabel responsif, dan alert callout.
  - Blok kode diproses dengan **Highlight.js** untuk pewarnaan sintaks multi-bahasa (JavaScript, PHP, HTML, CSS, JSON, Bash, dll) dan dilengkapi tombol salin kode interaktif.
  - Hasil HTML disanitasi menggunakan **DOMPurify** sebelum dirender oleh React guna mencegah potensi celah keamanan XSS.
- **Local Dev Server Middleware**: Panel admin (`/#/admin/documents`) memanfaatkan middleware Vite Dev Server (`vite-plugin-local-docs.js`) yang hanya aktif pada saat `npm run dev`. Ketika project dibuild (`npm run build`), fungsionalitas manajemen ini tidak diikutsertakan sehingga hasil build tetap statis murni dan aman.

---

## 🌟 Fitur-Fitur Utama

- **Rendering Sintaks Markdown Komprehensif**: Mendukung heading otomatis dengan anchor link, daftar berurutan/tidak berurutan/bersarang, kutipan (*blockquotes*), tabel data, task list/checklist, dan escaping karakter khusus.
- **GitHub-style Alert Callouts**: Mendukung 5 jenis callout visual (`[!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]`, `[!CAUTION]`).
- **Table of Contents (TOC) & ScrollSpy**: Bilah daftar isi otomatis yang mendeteksi heading pada dokumen dan menyorot bagian yang sedang dibaca secara *real-time*.
- **Client-Side Pagination**:
  - **Beranda**: Membatasi tampilan 6 kartu dokumentasi per halaman dengan grid responsif.
  - **Admin**: Membatasi 5 baris data per halaman dengan penyesuaian halaman otomatis saat data dihapus.
- **Penyaringan Instan (Live Search)**: Mencari dokumen berdasarkan judul, deskripsi, atau kategori secara langsung di beranda.
- **Tema Terang & Gelap (Dark/Light Mode)**: Deteksi otomatis preferensi sistem pengguna dengan opsi toggle manual yang tersimpan di `localStorage`.
- **Dukungan Media Fleksibel**: Mendukung tautan gambar eksternal (HTTPS CDN/S3) maupun gambar lokal relatif di `public/docs/images/`.
- **Indikator Progres & Estimasi Waktu Baca**: Menampilkan perkiraan waktu membaca dan garis progres scroll di bagian atas halaman.
- **Tampilan Ramah Cetak (Print Stylesheet)**: Layout otomatis disederhanakan saat mencetak dokumen melalui browser (`Ctrl + P`).

---

## 🛠️ Tech Stack

- **Framework**: [React](https://react.dev/) — Pengelolaan antarmuka berbasis komponen deklaratif dan custom hooks.
- **Build Tool**: [Vite](https://vite.dev/) — Development server berkecepatan tinggi dan static module bundler.
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) — Sistem utility styling berbasis CSS modern.
- **Markdown Parser**: [Marked](https://marked.js.org/) — Parser Markdown cepat dan dapat diekstensi.
- **Syntax Highlighter**: [Highlight.js](https://highlightjs.org/) — Pewarnaan sintaks kode multi-bahasa.
- **HTML Sanitizer**: [DOMPurify](https://github.com/cure53/DOMPurify) — Sanitasi output HTML untuk keamanan XSS.

---

## 🚀 Panduan Instalasi & Pengembangan

### 1. Instalasi Dependensi
Pastikan Node.js (versi 18 ke atas) telah terpasang di komputer Anda, kemudian jalankan:
```bash
npm install
```

### 2. Menjalankan Server Pengembangan Lokal
```bash
npm run dev
```
Buka browser pada alamat `http://localhost:3000`.

---

## ⚙️ Alur Kerja Pengelolaan Dokumen Lokal

Saat server pengembangan berjalan (`npm run dev`), Anda dapat mengelola dokumentasi melalui antarmuka web:

1. Buka rute **`http://localhost:3000/#/admin/documents`** atau klik tombol **"Kelola Dokumen"** di navbar/beranda.
2. Tambahkan dokumen baru dengan mengisi judul, slug URL, deskripsi, kategori, versi, serta mengunggah file `.md` atau mengetik langsung di editor teks.
3. Perubahan akan disimpan secara atomik ke berkas fisik di `public/docs/*.md` dan katalog `public/manifest.json`.
4. Setelah selesai mengelola dokumentasi, jalankan proses build untuk memperbarui berkas siap saji.

---

## 📦 Build & Deployment

### 1. Membangun Bundle Produksi
Jalankan perintah build untuk menghasilkan berkas statis:
```bash
npm run build
```
Seluruh aset statis yang telah diminifikasi (HTML, CSS, JavaScript, dan folder dokumentasi) akan tersimpan di dalam folder **`dist/`**.

### 2. Menguji Hasil Build Secara Lokal
```bash
npm run preview
```

### 3. Deployment ke Server Publik
Unggah seluruh isi folder `dist/` ke penyedia hosting statis pilihan Anda seperti **GitHub Pages**, **Vercel**, **Netlify**, **Cloudflare Pages**, **Nginx**, **Apache**, atau shared hosting (cPanel `public_html`). Tidak diperlukan runtime Node.js maupun database di server produksi.

---

## 📄 Lisensi & Kredit

- **Author**: Muhammad Lutfi Wahid ([GitHub @Mhmmadlthfi](https://github.com/Mhmmadlthfi))
- **Lisensi**: MIT License
