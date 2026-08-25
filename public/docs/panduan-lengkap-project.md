# Panduan Lengkap & Penjelasan Codebase Project

Selamat datang di panduan dokumentasi proyek **Mini Markdown Renderer & Documentation Viewer**! Dokumen ini disusun khusus dengan bahasa yang ramah pemula untuk membantu Anda memahami perjalanan proyek, fitur-fitur yang ada, cara kerja sistem, struktur kode (*codebase*), serta panduan mode pembaca (*User Reading Mode*).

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

Fase 4: User Reading Mode (Fitur Baru)
├── Mode khusus untuk klien: /#/read/:slug
├── Fokus membaca dokumen tertentu tanpa distraksi navigasi dokumen lain
└── Mode developer lengkap tetap tersedia: /#/:slug
```

> [!NOTE]
> Meskipun menggunakan **React.js**, aplikasi ini tetap menghasilkan file statis murni (`dist/`) saat dibuild, sehingga dapat di-host di mana saja tanpa memerlukan server Node.js di tahap produksi.

---

## 2. Fitur-Fitur Utama yang Tersedia

Berikut adalah fitur yang sudah terpasang dan siap Anda gunakan:

1. **Multi-Document Catalog**: Satu web untuk menampilkan puluhan bahkan ratusan dokumen Markdown.
2. **User Reading Mode (`/#/read/:slug`)**: Mode fokus membaca untuk pengguna/klien yang menyembunyikan navigasi lintas dokumen.
3. **Live Search / Filter**: Pencarian instan dokumen di halaman utama (*Documentation Hub*).
4. **Pemberitahuan / Callouts ala GitHub**:
   - `> [!NOTE]` — Informasi pendukung (biru).
   - `> [!TIP]` — Tips dan trik (hijau).
   - `> [!WARNING]` — Peringatan teknis (kuning).
   - `> [!IMPORTANT]` — Informasi penting wajib (ungu).
   - `> [!CAUTION]` — Tindakan berisiko tinggi (merah).
5. **Editor Code Block & Copy Button**: Tampilan blok kode gelap lengkap dengan tombol *copy to clipboard* interaktif dan penanda bahasa (*syntax highlighting*).
6. **Daftar Isi Otomatis (TOC) & ScrollSpy**: Menyorot heading yang sedang dibaca secara otomatis menggunakan *IntersectionObserver*.
7. **Dark Mode & Light Mode**: Menyesuaikan tema sistem secara otomatis dan tersimpan di `localStorage`.
8. **Asset Gambar Lokal & Eksternal**: Mendukung gambar dari folder lokal maupun link internet (CDN/Cloudinary/S3).
9. **Reading Time & Progress Bar**: Estimasi waktu baca dan indikator scroll di bagian atas layar.

---

## 3. Fitur Baru: User Reading Mode vs Developer Mode

Salah satu peningkatan terpenting pada versi terbaru adalah pemisahan antara **Developer Mode** dan **User Reading Mode**.

### Mengapa Fitur Ini Dibuat?
Ketika Anda membagikan dokumentasi penyesuaian sistem ke klien (misalnya melalui WhatsApp), klien sering kali hanya perlu membaca satu dokumen spesifik tersebut. Jika ada tombol "Semua Dokumen" atau "Dokumen Sebelumnya/Selanjutnya", klien bisa teralihkan ke dokumen internal lain yang mungkin belum relevan bagi mereka.

```text
Developer Mode URL (Internal Tim):
https://docs.perusahaan.com/#/pembaruan-fitur-halaman-products
Fitur: Menampilkan tombol "Semua Dokumen", navigasi Sebelumnya / Selanjutnya, dan link ke Beranda.

User Reading Mode URL (Untuk Dibagikan ke Klien/User):
https://docs.perusahaan.com/#/read/pembaruan-fitur-halaman-products
Fitur: Navigasi luar disembunyikan. Klien 100% fokus membaca dokumen tersebut saja!
```

### Tabel Perbandingan Mode Tampilan

| Komponen Antarmuka | Developer Mode (`/#/:slug`) | User Reading Mode (`/#/read/:slug`) |
| :--- | :---: | :---: |
| **Konten Markdown & Gambar** | ✅ Tampil | ✅ Tampil |
| **Daftar Isi (TOC) Dokumen** | ✅ Aktif | ✅ Aktif |
| **Ganti Tema (Dark / Light)** | ✅ Aktif | ✅ Aktif |
| **Salin Kode (Copy Button)** | ✅ Aktif | ✅ Aktif |
| **Tombol "← Semua Dokumen"** | ✅ Tampil | ❌ Disembunyikan |
| **Navigasi "← Sebelumnya / Selanjutnya →"** | ✅ Tampil | ❌ Disembunyikan |
| **Link Logo Navbar ke Beranda** | ✅ Aktif | ❌ Nonaktif (Hanya Brand) |

> [!TIP]
> **Contoh Pesan WhatsApp ke Klien:**  
> *"Halo Pak/Bu, berikut panduan penyesuaian halaman produk terbaru yang bisa dibaca melalui tautan berikut: `https://docs.perusahaan.com/#/read/pembaruan-fitur-halaman-products`"*

> [!IMPORTANT]
> **Catatan Konsep:** User Reading Mode dirancang untuk **fokus membaca (UX limitation)**, bukan sistem otentikasi/keamanan berbasis login. Jika pengguna sengaja mengetik URL `/#/` di browser, katalog utama tetap terbuka secara publik.

---

## 4. Bagaimana Aplikasi Ini Bekerja?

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
6. 'Highlight.js' mewarnai kode (PHP, JS, Python, SQL, dll)
                      │
                      ▼
7. 'DOMPurify' membersihkan HTML dari script jahat (XSS Safe)
                      │
                      ▼
8. Komponen React me-render halaman dalam User Reading Mode yang fokus!
```

---

## 5. Membedah Struktur Folder & Codebase

Struktur folder proyek telah diorganisir dengan rapi agar mudah dipelajari:

```text
markdown-renderer/
├── public/                     # Folder file publik (statis)
│   ├── docs/                   # Tempat Anda menaruh semua file Markdown (.md)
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
│   │   ├── useRoute.js         # Memantau URL, mode reading/developer, dan slug
│   │   └── useTheme.js         # Mengatur tema gelap/terang
│   ├── services/               # Jembatan pengambil data (fetch file & manifest)
│   │   ├── documentService.js
│   │   └── manifestService.js
│   ├── utils/                  # Fungsi pembantu murni (pure functions)
│   │   ├── markdown.js         # Konfigurasi Marked, Highlight.js, & Callouts
│   │   ├── readingTime.js      # Penghitung jumlah kata & waktu baca
│   │   └── router.js           # Pengatur navigasi URL, mode detection, & pushState
│   ├── App.jsx                 # Penentu halaman utama (Hub vs Dokumen)
│   ├── config.js               # Konfigurasi branding (nama website, logo, dll)
│   ├── main.jsx                # Titik awal masuknya React ke HTML (#root)
│   └── styles.css              # Styling Tailwind CSS v4 & kustomisasi font
│
├── index.html                  # File HTML dasar tempat React menempel (#root)
├── package.json                # Daftar dependensi package (React, Marked, Tailwind)
└── vite.config.js              # Pengaturan build tool Vite
```

### Tabel Penjelasan Modul Penting

| Modul / File | Tanggung Jawab Utama |
| :--- | :--- |
| **`src/utils/router.js`** | Mem-parse URL browser untuk menentukan apakah pengguna berada di Beranda (`home`), Mode Developer (`developer`), atau Mode Membaca (`reading`). |
| **`src/hooks/useRoute.js`** | Hook React yang menyediakan state `mode` dan `slug` secara reaktif saat URL berganti atau tombol Back browser ditekan. |
| **`src/components/layout/Navbar.jsx`** | Menyesuaikan tampilan navbar; menyembunyikan tombol "Semua Dokumen" jika `mode === 'reading'`. |
| **`src/components/documentation/DocumentNavigation.jsx`** | Komponen navigasi pagination yang otomatis `null` (hilang) saat `mode === 'reading'`. |
| **`src/components/documentation/MarkdownRenderer.jsx`** | Menampilkan HTML yang telah disanitasi dan menangani tombol copy kode. |
| **`src/components/documentation/TableOfContents.jsx`** | Membaca heading H2/H3 dan membuat menu navigasi internal halaman yang responsif. |

---

## 6. Cara Menambahkan Dokumen Baru (Praktik)

Sebagai developer, Anda cukup melakukan **2 langkah mudah** tanpa perlu menyentuh kode React sama sekali:

### Langkah 1: Buat File `.md` Baru
Buat file di dalam folder `public/docs/`, misalnya `public/docs/fitur-notifikasi.md`:

```markdown
# Fitur Notifikasi Otomatis

Penjelasan fitur notifikasi baru...

> [!TIP]
> Notifikasi akan dikirimkan secara otomatis setiap jam 08:00 pagi.
```

### Langkah 2: Daftarkan di `public/manifest.json`
Buka `public/manifest.json` dan tambahkan data dokumen Anda ke dalam array:

```json
{
  "slug": "fitur-notifikasi",
  "file": "./docs/fitur-notifikasi.md",
  "title": "Fitur Notifikasi Otomatis",
  "description": "Panduan konfigurasi pengiriman notifikasi instan.",
  "date": "25 Agustus 2026",
  "version": "v1.1.0",
  "author": "Tim Pengembang",
  "category": "Fitur"
}
```

Selesai!
- URL Developer: `http://localhost:3000/#/fitur-notifikasi`
- URL Khusus Klien: `http://localhost:3000/#/read/fitur-notifikasi`

---

## 7. Cara Menjalankan & Membangun Proyek (Commands)

Pastikan terminal Anda berada di folder proyek:

### 1. Menjalankan di Komputer Lokal (Development)
```bash
npm run dev
```
Buka browser di `http://localhost:3000`. Setiap kali Anda mengubah file markdown atau kode, halaman akan terupdate otomatis (*Hot Module Replacement*).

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
- 🕶️ **`/#/read/:slug`** adalah link yang Anda bagikan ke klien agar mereka fokus membaca tanpa teralihkan.
- 🎨 **Tailwind CSS** membuat tampilan antarmuka tampak modern, bersih, dan nyaman dibaca baik di mode terang maupun mode gelap.

*Selamat belajar dan selamat mendokumentasikan sistem Anda dengan menyenangkan!*
