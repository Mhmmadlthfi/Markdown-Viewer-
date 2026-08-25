# Panduan Lengkap & Penjelasan Codebase Project

Selamat datang di panduan dokumentasi proyek **Mini Markdown Renderer & Documentation Viewer**! Dokumen ini disusun khusus dengan bahasa yang ramah pemula untuk membantu Anda memahami perjalanan proyek, fitur-fitur yang ada, cara kerja sistem, struktur kode (*codebase*), mode pembaca (*User Reading Mode*), serta panel pengelolaan dokumen lokal (*Local Documentation Management*).

---

## 1. Perjalanan Singkat Proyek

Proyek ini bermula dari kebutuhan sederhana: **Bagaimana cara membagikan dokumentasi perubahan sistem kepada klien tanpa harus mengirim pesan panjang di WhatsApp atau membuat website dokumentasi yang terlalu rumit?**

Mari kita lihat evolusi perkembangannya:

```text
Fase 1: Vanilla JS (MVP)
├── Render 1 file markdown tunggal
├── Tampilan modern dengan Tailwind CSS & font General Sans
└── Fitur dasar: Dark/Light Mode, Table of Contents, & Copy Code

Fase 2: Multi-Document Engine
├── Mendukung banyak file markdown sekaligus via manifest.json
├── Client-side routing berbasis slug (contoh: #/update-dashboard)
└── Documentation Hub (Katalog beranda) & Previous/Next pagination

Fase 3: Refactoring ke React.js (Arsitektur Modular)
├── Kode lebih modular, bersih, dan mudah dipelihara
├── Penggunaan komponen deklaratif, Custom Hooks, dan Services
└── Tetap 100% Static Application tanpa backend/database

Fase 4: User Reading Mode (Khusus Klien)
├── Mode khusus untuk klien: /#/read/:slug
├── Fokus membaca dokumen tertentu tanpa distraksi navigasi dokumen lain
└── Mode developer lengkap tetap tersedia: /#/:slug

Fase 5: Local Documentation Management (Admin Lokal)
├── Panel pengelola dokumen GUI: /#/admin/documents
├── Tambah, edit, dan hapus file Markdown serta manifest.json langsung dari browser
└── Aman 100%: hanya aktif di lingkungan lokal (npm run dev)
```

> [!NOTE]
> Meskipun menggunakan **React.js** dan memiliki panel pengelola lokal, aplikasi ini tetap menghasilkan file statis murni (`dist/`) saat dibuild, sehingga dapat di-host di mana saja tanpa memerlukan server Node.js di tahap produksi.

---

## 2. Fitur-Fitur Utama yang Tersedia

Berikut adalah fitur yang sudah terpasang dan siap Anda gunakan:

1. **Multi-Document Catalog**: Satu web untuk menampilkan puluhan bahkan ratusan dokumen Markdown.
2. **Local Documentation Management (`/#/admin/documents`)**: Panel GUI lokal untuk membuat, mengedit, dan menghapus dokumen Markdown serta `manifest.json`.
3. **User Reading Mode (`/#/read/:slug`)**: Mode fokus membaca untuk pengguna/klien yang menyembunyikan navigasi lintas dokumen.
4. **Live Search / Filter**: Pencarian instan dokumen di halaman utama (*Documentation Hub*).
5. **Pemberitahuan / Callouts ala GitHub**:
   - `> [!NOTE]` — Informasi pendukung (biru).
   - `> [!TIP]` — Tips dan trik (hijau).
   - `> [!WARNING]` — Peringatan teknis (kuning).
   - `> [!IMPORTANT]` — Informasi penting wajib (ungu).
   - `> [!CAUTION]` — Tindakan berisiko tinggi (merah).
6. **Editor Code Block & Copy Button**: Tampilan blok kode gelap dengan font **Source Code Pro**, tombol *copy to clipboard* interaktif, dan penanda bahasa (*syntax highlighting*).
7. **Daftar Isi Otomatis (TOC) & ScrollSpy**: Menyorot heading yang sedang dibaca secara otomatis menggunakan *IntersectionObserver* tanpa merusak SPA Hash Router.
8. **Dark Mode & Light Mode**: Menyesuaikan tema sistem secara otomatis dan tersimpan di `localStorage`.
9. **Asset Gambar Lokal & Eksternal**: Mendukung gambar dari folder lokal maupun link internet (CDN/Cloudinary/S3).
10. **Reading Time & Progress Bar**: Estimasi waktu baca dan indikator scroll di bagian atas layar.

---

## 3. Fitur Baru: Local Documentation Management (`/#/admin/documents`)

Untuk mempercepat kerja developer, kini Anda tidak perlu lagi membuat file `.md` dan mengedit `manifest.json` secara manual lewat text editor. Anda dapat mengelolanya langsung melalui antarmuka grafis di browser!

```text
Alur Kerja Developer:
1. Jalankan `npm run dev`
2. Buka `http://localhost:3000/#/admin/documents` (atau klik menu "Kelola Dokumen" di Navbar)
3. Buat / Edit / Hapus dokumentasi (upload file .md atau ketik langsung di form)
4. Sistem otomatis menyimpan file ke `public/docs/*.md` dan memperbarui `public/manifest.json`
5. Jalankan `npm run build` dan deploy folder `dist/` ke web server publik!
```

> [!IMPORTANT]
> **Keamanan Lingkungan (Local-Only):** Fitur ini menggunakan middleware Vite Dev Server (`vite-plugin-local-docs.js`) yang **hanya aktif saat `npm run dev` berjalan**. Pada production build (`npm run build`), endpoint API dan tombol admin tidak diikutsertakan sehingga server publik tetap 100% aman dan statis.

---

## 4. User Reading Mode vs Developer Mode

Pemisahan antara **Developer Mode** dan **User Reading Mode** memastikan klien Anda tidak terdistraksi dengan dokumen internal lainnya:

```text
Developer Mode URL (Internal Tim):
https://docs.perusahaan.com/#/pembaruan-fitur-halaman-products
Fitur: Menampilkan tombol "Semua Dokumen", navigasi Sebelumnya / Selanjutnya, dan link ke Beranda.

User Reading Mode URL (Untuk Dibagikan ke Klien/User):
https://docs.perusahaan.com/#/read/pembaruan-fitur-halaman-products
Fitur: Navigasi luar disembunyikan. Klien 100% fokus membaca dokumen tersebut saja!
```

| Komponen Antarmuka | Developer Mode (`/#/:slug`) | User Reading Mode (`/#/read/:slug`) |
| :--- | :---: | :---: |
| **Konten Markdown & Gambar** | ✅ Tampil | ✅ Tampil |
| **Daftar Isi (TOC) Dokumen** | ✅ Aktif | ✅ Aktif |
| **Ganti Tema (Dark / Light)** | ✅ Aktif | ✅ Aktif |
| **Salin Kode (Copy Button)** | ✅ Aktif | ✅ Aktif |
| **Tombol "← Semua Dokumen"** | ✅ Tampil | ❌ Disembunyikan |
| **Navigasi "← Sebelumnya / Selanjutnya →"** | ✅ Tampil | ❌ Disembunyikan |
| **Link Logo Navbar ke Beranda** | ✅ Aktif | ❌ Nonaktif (Hanya Brand) |

---

## 5. Bagaimana Aplikasi Ini Bekerja?

Konsep utama aplikasi ini adalah **"Markdown sebagai Sumber Kebenaran (Source of Truth)"**.

Berikut diagram alur data dari file Markdown hingga tampil di layar:

```text
1. User Membuka URL (contoh: #/read/pembaruan-fitur-halaman-products)
                      │
                      ▼
2. Hook 'useRoute' mendeteksi mode: "reading" dan slug: "pembaruan-fitur-halaman-products"
                      │
                      ▼
3. 'manifestService' mencari file terkait di manifest.json
   Hasil: "./docs/pembaruan-fitur-halaman-products.md"
                      │
                      ▼
4. 'documentService' mengambil isi teks Markdown (fetch)
                      │
                      ▼
5. 'Marked.js' mengubah Markdown menjadi HTML mentah
                      │
                      ▼
6. 'Highlight.js' mewarnai kode (PHP, JS, Python, SQL, dll) dengan font Source Code Pro
                      │
                      ▼
7. 'DOMPurify' membersihkan HTML dari script jahat (XSS Safe)
                      │
                      ▼
8. Komponen React me-render halaman dalam User Reading Mode yang fokus!
```

---

## 6. Membedah Struktur Folder & Codebase

Struktur folder proyek telah diorganisir dengan rapi agar mudah dipelajari:

```text
markdown-renderer/
├── public/                     # Folder file publik (statis)
│   ├── docs/                   # Tempat tersimpannya semua file Markdown (.md)
│   │   ├── images/             # Gambar lokal untuk dokumentasi
│   │   ├── update-dashboard.md
│   │   ├── pembaruan-fitur-halaman-products.md
│   │   └── panduan-lengkap-project.md
│   ├── manifest.json           # DAFTAR ISI UTAMA seluruh dokumentasi
│   └── favicon.svg             # Logo kecil di tab browser
│
├── src/                        # Source code aplikasi React
│   ├── components/             # Komponen UI potongan antarmuka
│   │   ├── layout/             # Komponen tata letak (Navbar, Sidebar, PageLayout)
│   │   ├── documentation/      # Komponen dokumen (Header, MarkdownRenderer, TOC, Nav, List)
│   │   └── ui/                 # Komponen kecil (ThemeToggle, BackToTop, Skeleton, NotFound)
│   ├── hooks/                  # Custom Hooks untuk mengelola logika & data
│   │   ├── useDocument.js      # Mengambil dan memproses data dokumen
│   │   ├── useRoute.js         # Memantau URL, mode reading/developer/admin, dan slug
│   │   └── useTheme.js         # Mengatur tema gelap/terang
│   ├── pages/                  # Halaman utama aplikasi
│   │   ├── HomePage.jsx        # Beranda Documentation Hub
│   │   ├── DocumentationPage.jsx # Halaman renderer isi dokumen
│   │   └── AdminPage.jsx       # Panel Manajemen Dokumentasi Lokal
│   ├── services/               # Jembatan pengambil data (fetch file & manifest)
│   │   ├── documentService.js
│   │   └── manifestService.js  # Termasuk operasi API create/update/delete lokal
│   ├── utils/                  # Fungsi pembantu murni (pure functions)
│   │   ├── markdown.js         # Konfigurasi Marked, Highlight.js, & Callouts
│   │   ├── readingTime.js      # Penghitung jumlah kata & waktu baca
│   │   └── router.js           # Pengatur navigasi URL, mode detection, & pushState
│   ├── App.jsx                 # Penentu view (Home / Documentation / Admin)
│   ├── config.js               # Konfigurasi branding (nama website, logo, dll)
│   ├── main.jsx                # Titik awal masuknya React ke HTML (#root)
│   └── styles.css              # Styling Tailwind CSS v4 & custom typography
│
├── vite-plugin-local-docs.js   # Plugin middleware Vite Dev Server untuk CRUD lokal
├── index.html                  # File HTML dasar tempat React menempel (#root)
├── package.json                # Daftar dependensi package (React, Marked, Tailwind)
└── vite.config.js              # Pengaturan build tool Vite
```

---

## 7. Cara Menjalankan & Membangun Proyek (Commands)

Pastikan terminal Anda berada di folder proyek:

### 1. Menjalankan di Komputer Lokal (Development)
```bash
npm run dev
```
Buka browser di `http://localhost:3000`. Panel manajemen dokumentasi dapat dibuka di `http://localhost:3000/#/admin/documents`.

### 2. Membangun untuk Production (Build)
```bash
npm run build
```
Perintah ini akan membuat folder baru bernama **`dist/`**. Folder ini berisi file HTML, CSS, JavaScript yang sudah diperkecil (*minified*), serta file markdown Anda.

### 3. Menguji Hasil Build (Preview)
```bash
npm run preview
```

---

## 8. Cara Melakukan Deployment ke Server Publik

Folder `dist/` adalah hasil akhir yang siap disebarkan ke internet:

- **Hosting Gratis (Vercel / Netlify / GitHub Pages / Cloudflare Pages):**
  - Hubungkan repository Git Anda ke platform tersebut.
  - Atur **Build Command**: `npm run build`
  - Atur **Output Directory**: `dist`
- **Server VPS / Shared Hosting Tradisional (cPanel / Nginx / Apache):**
  - Cukup upload seluruh isi folder `dist/` ke direktori `public_html` atau root web server Anda.
  - Tidak perlu menginstall Node.js di server, karena server hanya menyajikan file statis biasa.

---

## 9. Rangkuman untuk Pemula

- 💡 **React** digunakan untuk membuat struktur kode rapi dan modular.
- 📝 **Markdown** adalah tempat Anda menulis seluruh isi konten dokumentasi.
- 📋 **Manifest.json** adalah buku daftar isi yang menghubungkan URL dengan file markdown.
- ⚙️ **`/#/admin/documents`** adalah panel lokal untuk menambah/mengedit dokumen dengan mudah.
- 🕶️ **`/#/read/:slug`** adalah link yang Anda bagikan ke klien agar mereka fokus membaca tanpa teralihkan.
- 🎨 **Tailwind CSS** membuat tampilan antarmuka tampak modern, bersih, dan nyaman dibaca baik di mode terang maupun mode gelap.

*Selamat belajar dan selamat mendokumentasikan sistem Anda dengan menyenangkan!*
