# Panduan Lengkap & Showcase Markdown Renderer

Dokumen ini berfungsi sebagai **showcase tipografi**, **panduan sintaksis**, dan **alat uji fungsionalitas visual** bagi aplikasi *Documentation Viewer*. Seluruh elemen Markdown di bawah ini dirender secara dinamis menggunakan mesin *Marked.js*, *Highlight.js* dengan font **Source Code Pro**, serta sistem sanitasi *DOMPurify* yang aman dari serangan XSS.

---

## 1. Tipografi Paragraf & Format Teks

Paragraf teks dirancang dengan tinggi baris (*line-height*) yang proporsional dan kontras warna yang nyaman untuk pembacaan jangka panjang, baik dalam mode terang (*Light Mode*) maupun mode gelap (*Dark Mode*).

Berikut adalah contoh paragraf umum yang memadukan berbagai gaya pemformatan teks:

Pemformatan teks dasar mencakup teks **tebal (bold)** untuk menegaskan informasi krusial, teks *miring (italic)* untuk istilah teknis atau penekanan halus, serta kombinasi ***tebal dan miring (bold italic)*** untuk frasa yang memerlukan perhatian khusus. Anda juga dapat menyematkan kode sebaris (*inline code*) seperti `const status = "active";` di dalam aliran kalimat secara natural.

Tautan luar dapat disematkan secara langsung, seperti tautan menuju [Dokumentasi Resmi Markdown](https://www.markdownguide.org) atau repositori [GitHub Pengembang](https://github.com/Mhmmadlthfi).

---

## 2. Struktur Heading & Hirarki Dokumen

Heading digunakan untuk menstrukturkan hierarki dokumen dan secara otomatis dipetakan ke dalam bilah **Daftar Isi (Table of Contents)** di sisi kanan:

# Heading 1 — Judul Utama Bagian
Dokumentasi tingkat pertama untuk bab besar.

## Heading 2 — Sub-bab Pembahasan
Digunakan untuk topik utama di dalam sebuah bab.

### Heading 3 — Bagian Spesifik
Menjelaskan rincian teknis dari sub-bab.

#### Heading 4 — Rincian Sub-komponen
Tingkat heading terdalam untuk detail implementasi kecil.

---

## 3. Daftar (Lists)

### Daftar Tidak Berurutan (Unordered List)
- Frontend Framework: React dengan arsitektur komponen deklaratif.
- Build Engine: Vite dengan Hot Module Replacement (HMR) berkecepatan tinggi.
- Desain Antarmuka: Tailwind CSS v4 dengan dukungan native Dark Mode.
- Parser Markdown: Marked.js dengan ekstensi custom callout & sanitizer.

### Daftar Berurutan (Ordered List)
1. Kloning repositori atau unduh source code proyek ke komputer lokal.
2. Jalankan perintah `npm install` untuk mengunduh dependensi.
3. Jalankan `npm run dev` untuk memulai development server lokal.
4. Buka browser pada alamat `http://localhost:3000/#/documentation`.

### Daftar Bersarang (Nested List)
- Arsitektur Aplikasi
  - Halaman Antarmuka (Pages)
    - `HomePage.jsx` — Katalog dokumentasi dengan layout lebar.
    - `DocumentationPage.jsx` — Tampilan membaca dengan layout fokus.
    - `AdminPage.jsx` — Manajemen dokumen lokal (*development only*).
  - Utilitas Inti (Utils)
    - `markdown.js` — Konfigurasi renderer dan sanitasi.
    - `router.js` — Client-side hash router dan link generator.

---

## 4. Kotak Peringatan & Pemberitahuan (Callouts)

Sistem ini mendukung 5 jenis GitHub-style Callout untuk menyorot informasi penting:

> [!NOTE]
> **Catatan:** Ini adalah callout tipe *NOTE* yang digunakan untuk memberikan konteks latar belakang atau penjelasan tambahan yang relevan.

> [!TIP]
> **Tips:** Gunakan pintasan keyboard `Ctrl + P` atau `Cmd + P` untuk mencetak dokumen dalam format lembar cetak (*Print Stylesheet*) yang rapi dan bebas elemen antarmuka web.

> [!IMPORTANT]
> **Penting:** Fitur *Local Documentation Management* (`/#/admin/documents`) hanya aktif pada lingkungan pengembangan lokal melalui `npm run dev` dan otomatis dinonaktifkan pada static build produksi.

> [!WARNING]
> **Peringatan:** Pastikan ukuran berkas Markdown yang diunggah tidak melebihi batas maksimal **2 MB** agar performa parsing tetap optimal.

> [!CAUTION]
> **Perhatian:** Menghapus dokumen melalui panel Admin akan menghapus berkas `.md` fisik dari folder `public/docs/` secara permanen.

---

## 5. Kutipan Teks (Blockquote)

Kutipan standar dapat digunakan untuk mengutip pernyataan atau prinsip desain:

> "Simplicity is prerequisite for reliability."
> — *Edsger W. Dijkstra*

Kutipan bersarang juga didukung:

> Prinsip Desain Modular:
> > Setiap komponen harus memiliki tanggung jawab tunggal yang jelas dan mudah diuji secara terisolasi.

---

## 6. Blok Kode & Pewarnaan Sintaks (Syntax Highlighting)

Semua blok kode di bawah ini menggunakan font **Source Code Pro**, dilengkapi dengan tombol **Copy Code** interaktif, penanda badge bahasa, serta pewarnaan sintaks (*Highlight.js*).

### JavaScript (ES6+)
```javascript
// Utilitas penghitung estimasi waktu membaca dokumen
export function calculateReadingTime(markdownText = '', wordsPerMinute = 200) {
  const cleanText = markdownText.replace(/[#*`_\[\]()>-]/g, ' ').trim();
  const words = cleanText.split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const minutes = Math.ceil(wordCount / wordsPerMinute) || 1;

  return {
    wordCount,
    minutes,
    readingTimeText: `${minutes} min read`
  };
}
```

### PHP (Modern)
```php
<?php

namespace App\Services;

class DocumentService
{
    private string $docsPath;

    public function __construct(string $docsPath)
    {
        $this->docsPath = rtrim($docsPath, '/');
    }

    public function getDocumentContent(string $slug): ?string
    {
        $filePath = "{$this->docsPath}/{$slug}.md";
        
        if (!file_exists($filePath)) {
            return null;
        }

        return file_get_contents($filePath);
    }
}
```

### HTML5
```html
<!DOCTYPE html>
<html lang="id" class="scroll-smooth">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Documentation Viewer</title>
  </head>
  <body class="bg-zinc-50 dark:bg-[#0f1117] text-zinc-800 dark:text-zinc-200">
    <div id="root"></div>
  </body>
</html>
```

### CSS / Tailwind CSS
```css
/* Styling tipografi khusus untuk code block */
.code-block-container pre,
.code-block-container pre code,
.markdown-content pre code {
  font-family: 'Source Code Pro', ui-monospace, SFMono-Regular, monospace !important;
  font-size: 13.5px;
  line-height: 1.7;
}
```

### JSON
```json
{
  "slug": "documentation",
  "file": "./docs/documentation.md",
  "title": "Panduan Lengkap & Showcase Markdown Renderer",
  "version": "v1.0.0",
  "date": "2026-08-25",
  "category": "Documentation"
}
```

### Bash / Shell
```bash
# Membangun bundle produksi static
npm run build

# Menjalankan preview lokal hasil build
npm run preview
```

---

## 7. Tabel Data (Tables)

Tabel Markdown dilengkapi dengan container responsif *horizontal-scroll* dan garis pembatas yang elegan:

| Komponen / Fitur | Developer Mode (`/#/:slug`) | User Reading Mode (`/#/read/:slug`) | Keterangan |
| :--- | :---: | :---: | :--- |
| **Documentation Page** | `/#/:slug` | `/#/read/:slug` | Halaman utama tampilan pembaca |
| **Konten Markdown** | ✅ Aktif | ✅ Aktif | Rendering penuh teks, tabel, dan gambar |
| **Daftar Isi (TOC)** | ✅ Aktif | ✅ Aktif | Navigasi heading dengan ScrollSpy |
| **Ganti Tema (Theme)** | ✅ Aktif | ✅ Aktif | Pilihan mode Terang / Gelap |
| **Tombol Salin Kode** | ✅ Aktif | ✅ Aktif | Interaksi copy to clipboard |
| **Tombol Semua Dokumen**| ✅ Tampil | ❌ Sembunyi | Menjaga fokus pembacaan klien |
| **Navigasi Prev / Next**| ✅ Tampil | ❌ Sembunyi | Halaman berikutnya / sebelumnya |
| **Link Logo Header** | ✅ Beranda | ❌ Nonaktif | Hanya menampilkan nama brand |

---

## 8. Gambar & Media Eksternal (Images)

Aplikasi mendukung rendering gambar eksternal berbasis HTTPS dengan rasio aspek terjaga dan sudut membulat:

![Ilustrasi Coding & Dokumentasi](https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1000&auto=format&fit=crop&q=80)

*Gambar: Contoh penyematan media eksternal beresolusi tinggi tanpa membebani ukuran repositori proyek.*

---

## 9. Daftar Tugas (Task List / Checklist)

- [x] Migrasi arsitektur dari Vanilla JS ke React.js
- [x] Implementasi Custom Callout ala GitHub (`[!NOTE]`, `[!TIP]`, `[!WARNING]`, `[!IMPORTANT]`, `[!CAUTION]`)
- [x] Penerapan font **Source Code Pro** khusus untuk blok kode
- [x] Pemisahan Wide Layout untuk Beranda/Admin dan Narrow Reading Layout untuk Dokumen
- [x] Penambahan fitur *User Reading Mode* (`/#/read/:slug`)
- [x] Penambahan pagination pada Beranda (6 item/halaman) dan Admin (5 baris/halaman)
- [ ] Integrasi automated deployment workflow

---

## 10. Karakter Khusus & Escaping

Karakter yang memiliki arti khusus dalam sintaks Markdown dapat di-escape menggunakan tanda *backslash* (`\`):

- Menampilkan bintang tanpa format tebal: \*bukan tebal\*
- Menampilkan kurung siku tanpa tautan: \[Bukan Tautan\]
- Menampilkan tanda pagar tanpa heading: \# Bukan Heading
- Menampilkan tanda kutip tanpa blockquote: \> Bukan Blockquote

---

## 11. Contoh Konten Campuran (Mixed Content Showcase)

Di bawah ini adalah demonstrasi bagaimana seluruh elemen visual saling berpadu secara harmonis:

Dalam arsitektur perangkat lunak modern, dokumentasi bukan sekadar pelengkap, melainkan **fondasi komunikasi teknis**. Ketika mengimplementasikan modul baru seperti `AuthenticationService`, pastikan Anda mencatat keputusan desain penting:

> [!NOTE]
> Selalu simpan token otorisasi di *HttpOnly Cookie* untuk mencegah kerentanan terhadap serangan *Cross-Site Scripting (XSS)*.

Langkah-langkah integrasi umum:
1. Konfigurasikan file lingkungan `.env.local` dengan kredensial API.
2. Daftarkan rute proteksi pada middleware aplikasi:
   ```javascript
   export function authMiddleware(req, res, next) {
     const token = req.cookies.get('session_token');
     if (!token) return res.redirect('/login');
     return next();
   }
   ```
3. Uji alur otentikasi menggunakan kredensial dummy di lingkungan *staging*.

---

*Dokumentasi ini siap dijadikan referensi dan template pengujian untuk seluruh kebutuhan penulisan dokumen sistem Anda.*
