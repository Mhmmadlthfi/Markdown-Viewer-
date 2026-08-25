# Improvement Specification — Multi-Document Routing & External Assets

## 1. Overview

Project Markdown Renderer yang saat ini sudah selesai diimplementasikan akan dikembangkan lebih lanjut agar dapat digunakan sebagai **mini static documentation engine**.

Versi awal berfokus pada:

* Rendering satu file Markdown
* Custom Markdown styling
* Light/dark mode
* Syntax highlighting
* Table of Contents
* Copy code
* Responsive UI
* Static build menggunakan Vite

Improvement ini bertujuan agar satu deployment dapat menangani **banyak file Markdown**, tanpa perlu melakukan build project setiap kali menambahkan atau mengubah satu dokumentasi.

Selain itu, asset image dalam dokumentasi sebaiknya dapat menggunakan **external URL**, sehingga screenshot/gambar tidak harus disimpan di dalam project.

---

# 2. Goals

Improvement harus menghasilkan kemampuan berikut:

1. Satu deployment dapat menampilkan banyak Markdown.
2. Setiap dokumentasi memiliki URL/path sendiri.
3. Tidak perlu membuat project terpisah untuk setiap dokumentasi.
4. Tidak perlu rebuild frontend ketika hanya mengubah isi Markdown jika file Markdown dapat disajikan sebagai static asset secara terpisah.
5. Markdown dapat menggunakan image URL eksternal.
6. Existing custom styling dan seluruh fitur UI harus tetap bekerja.
7. Tetap menjadi static application tanpa backend/database.
8. Routing harus sederhana dan tidak membutuhkan framework frontend tambahan.
9. Developer dapat menambahkan dokumentasi baru dengan workflow yang sederhana.

---

# 3. Target Architecture

Arsitektur yang diinginkan:

```text
                    Documentation Website
                            │
                            ▼
                       index.html
                            │
                            ▼
                     Simple Router
                            │
              ┌─────────────┼─────────────┐
              ▼             ▼             ▼
       /update-login   /dashboard     /payment
              │             │             │
              ▼             ▼             ▼
       update-login.md dashboard.md payment.md
              │             │             │
              └─────────────┼─────────────┘
                            ▼
                   Markdown Renderer
                            │
                    Marked + DOMPurify
                            │
                            ▼
                    Custom Markdown UI
```

Satu frontend renderer digunakan untuk seluruh dokumentasi.

---

# 4. Multi-Document Support

## 4.1 Requirement

Aplikasi tidak lagi mengasumsikan hanya terdapat satu file:

```text
documentation.md
```

Aplikasi harus dapat menangani:

```text
docs/
├── update-login.md
├── update-dashboard.md
├── update-payment.md
└── update-august.md
```

Setiap file dapat diakses melalui URL berbeda.

Contoh:

```text
/docs/update-login
/docs/update-dashboard
/docs/update-payment
/docs/update-august
```

---

# 5. Client-Side Routing

Tidak perlu menggunakan framework routing seperti:

* Vue Router
* React Router

Gunakan simple client-side routing berbasis:

```javascript
window.location.pathname
```

Contoh:

```text
/update-login
```

harus diterjemahkan menjadi:

```text
/docs/update-login.md
```

Flow:

```text
Browser URL
    ↓
window.location.pathname
    ↓
extract slug
    ↓
resolve Markdown file
    ↓
fetch Markdown
    ↓
Marked
    ↓
DOMPurify
    ↓
render
```

Routing logic harus dipisahkan dari logic Markdown renderer.

---

# 6. Recommended Route Strategy

Gunakan slug yang bersih.

Contoh:

```text
/update-login
/update-dashboard
/update-payment
```

Jangan menjadikan `.md` sebagai bagian URL public:

```text
/update-login.md
```

URL public harus merepresentasikan halaman dokumentasi, bukan implementasi file.

---

# 7. Document Manifest

Jangan melakukan hard-code mapping besar di router jika jumlah dokumentasi mulai bertambah.

Gunakan manifest sederhana.

Contoh:

```json
{
  "documents": [
    {
      "slug": "update-login",
      "file": "update-login.md",
      "title": "Update Login",
      "date": "2026-08-20"
    },
    {
      "slug": "update-dashboard",
      "file": "update-dashboard.md",
      "title": "Update Dashboard",
      "date": "2026-08-25"
    }
  ]
}
```

Manifest dapat digunakan untuk:

* resolve slug
* title
* date
* metadata
* daftar dokumentasi
* future documentation index

---

# 8. Documentation Index

Tambahkan optional homepage:

```text
/
```

yang menampilkan daftar dokumentasi.

Contoh:

```text
Documentation

Recent Updates
────────────────────────────────────

Update Dashboard
25 August 2026
Perubahan pada dashboard sistem.

Update Login
20 August 2026
Perubahan workflow login.

Payment Configuration
15 August 2026
Penyesuaian konfigurasi payment.
```

Setiap item dapat diklik untuk menuju:

```text
/update-dashboard
/update-login
/payment-configuration
```

Homepage ini harus menggunakan data dari manifest.

---

# 9. Markdown Loading

Markdown harus di-load secara runtime.

Contoh:

```javascript
fetch('/docs/update-dashboard.md')
```

Kemudian hasilnya diproses:

```text
Markdown file
      ↓
fetch()
      ↓
string
      ↓
Marked
      ↓
DOMPurify
      ↓
HTML
      ↓
Markdown content container
```

Jangan melakukan hard-code isi Markdown ke dalam JavaScript.

---

# 10. Build Behavior

Satu frontend tetap dibuild:

```bash
npm run build
```

menghasilkan:

```text
dist/
├── index.html
├── assets/
└── docs/
    ├── update-login.md
    ├── update-dashboard.md
    └── update-payment.md
```

Namun architecture harus mempertimbangkan bahwa Markdown merupakan **content asset**, bukan bagian dari source code renderer.

Tujuannya agar perubahan content dapat dilakukan tanpa harus mengubah logic frontend.

Jika environment deployment memungkinkan static Markdown files diperbarui secara independen, perubahan `.md` tidak perlu menyebabkan rebuild frontend.

---

# 11. Important Deployment Consideration

Karena URL seperti:

```text
/update-dashboard
```

bukan file fisik:

```text
update-dashboard.html
```

static hosting harus dikonfigurasi agar route tersebut melakukan fallback ke:

```text
index.html
```

Flow:

```text
/update-dashboard
       ↓
Static server
       ↓
fallback
       ↓
index.html
       ↓
JavaScript membaca pathname
       ↓
load update-dashboard.md
```

Pastikan konfigurasi deployment sesuai dengan hosting yang digunakan.

---

# 12. External Image Support

Markdown harus mendukung external image URL.

Contoh:

```markdown
![Dashboard](https://cdn.example.com/images/dashboard.webp)
```

Renderer harus menghasilkan image yang dapat ditampilkan langsung di browser.

Tidak perlu melakukan download atau copy image ke project.

---

# 13. Image Storage Recommendation

Untuk dokumentasi yang memiliki banyak screenshot, image sebaiknya dapat disimpan pada external storage/object storage/CDN.

Contoh:

```text
Image Storage
├── dashboard.webp
├── login.webp
├── payment.webp
└── workflow.webp
```

Markdown hanya menyimpan URL:

```markdown
![Dashboard](https://cdn.example.com/dashboard.webp)
```

Keuntungan:

* ukuran repository tetap kecil
* ukuran deployment tetap kecil
* image dapat digunakan oleh beberapa dokumentasi
* update image tidak membutuhkan perubahan frontend
* dokumentasi lebih mudah dikelola

Google Drive dapat digunakan jika kebutuhan sangat sederhana, tetapi untuk production sebaiknya gunakan storage yang menyediakan stable public/direct asset URL.

Contoh kategori storage yang dapat dipertimbangkan:

* Cloudflare R2
* Cloudinary
* object storage lain
* existing company asset server

---

# 14. Relative Image Support

Selain external image URL, tetap pertahankan dukungan terhadap relative image.

Contoh:

```markdown
![Dashboard](./images/dashboard.webp)
```

Keduanya harus bekerja:

```markdown
![External](https://cdn.example.com/external.webp)

![Local](./images/local.webp)
```

---

# 15. Image Styling

Semua image Markdown tetap menggunakan existing custom styling.

Requirement:

* responsive
* `max-width: 100%`
* rounded corners
* subtle border
* optional shadow
* tidak menyebabkan horizontal overflow
* mempertahankan aspect ratio

Jika memungkinkan, tambahkan optional image preview/lightbox sebagai enhancement.

---

# 16. Existing Features Must Remain Compatible

Improvement tidak boleh merusak fitur yang sudah ada.

Fitur berikut harus tetap bekerja pada seluruh Markdown:

* Heading styling
* Inline code styling
* Code block
* Syntax highlighting
* Blockquote
* Callout
* Table
* List
* Image
* Links
* Dark mode
* Light mode
* Table of Contents
* Smooth scrolling
* Copy code
* Back-to-top
* Reading progress
* Reading time
* Responsive layout

---

# 17. Dark Mode

Dark/light mode harus tetap bersifat global terhadap seluruh halaman.

Navigasi dari:

```text
/update-login
```

ke:

```text
/update-dashboard
```

tidak boleh mereset theme preference.

Gunakan `localStorage` yang sudah digunakan pada implementasi sebelumnya.

---

# 18. Navigation Experience

Navbar dapat ditingkatkan agar ketika terdapat banyak dokumentasi terdapat navigation yang jelas.

Minimal:

```text
Documentation       ☀/☾
```

Homepage:

```text
Documentation
```

dan setiap dokumentasi memiliki cara mudah untuk kembali ke homepage.

Contoh:

```text
← All Documentation
```

---

# 19. Previous / Next Navigation

Sebagai enhancement, tambahkan navigation di bagian bawah dokumen:

```text
┌──────────────────────┐        ┌──────────────────────┐
│ ← Previous           │        │ Next →              │
│ Update Login         │        │ Payment Update      │
└──────────────────────┘        └──────────────────────┘
```

Data dapat berasal dari manifest.

Fitur ini membantu user membaca dokumentasi secara sequential.

---

# 20. Documentation Metadata

Manifest dapat menyimpan metadata:

```json
{
  "slug": "update-dashboard",
  "file": "update-dashboard.md",
  "title": "Update Dashboard",
  "description": "Perubahan dashboard pada sistem.",
  "date": "2026-08-25",
  "version": "1.4.0"
}
```

Metadata dapat digunakan untuk:

* document index
* `<title>`
* meta description
* document header
* previous/next navigation

---

# 21. Dynamic Page Title

Saat user membuka:

```text
/update-dashboard
```

browser title harus berubah menjadi:

```text
Update Dashboard — Documentation
```

bukan selalu:

```text
Documentation
```

---

# 22. 404 Documentation

Jika user membuka:

```text
/document-yang-tidak-ada
```

jangan menampilkan error browser.

Tampilkan custom 404 page:

```text
Documentation Not Found

The documentation you're looking for doesn't exist.

← Back to Documentation
```

---

# 23. Security

Tetap gunakan DOMPurify setelah Markdown parsing.

Flow harus tetap:

```text
Markdown
   ↓
Marked
   ↓
DOMPurify
   ↓
DOM
```

Jangan mengubah menjadi:

```text
Markdown
   ↓
Marked
   ↓
innerHTML
```

tanpa sanitization.

External image tidak boleh digunakan sebagai jalur untuk menyisipkan arbitrary HTML/JavaScript.

---

# 24. URL Encoding

Router harus menangani slug secara aman.

Prioritaskan slug sederhana:

```text
update-dashboard
payment-configuration
august-2026-update
```

Hindari karakter yang tidak diperlukan.

Jika manifest berisi slug yang tidak valid, aplikasi harus menangani error dengan graceful fallback.

---

# 25. Backward Compatibility

Jika project sebelumnya hanya memiliki:

```text
documentation.md
```

jangan membuat implementasi lama rusak.

Boleh mempertahankan:

```text
/docs/documentation.md
```

sebagai default document.

Namun architecture baru harus memungkinkan migration ke:

```text
/docs/update-login.md
/docs/update-dashboard.md
```

tanpa perubahan besar pada renderer.

---

# 26. Recommended Project Structure

Struktur dapat dikembangkan menjadi:

```text
markdown-renderer/
│
├── public/
│   ├── docs/
│   │   ├── update-login.md
│   │   ├── update-dashboard.md
│   │   └── update-payment.md
│   │
│   └── manifest.json
│
├── src/
│   ├── main.js
│   ├── router.js
│   ├── markdown.js
│   ├── theme.js
│   ├── toc.js
│   ├── navigation.js
│   └── styles.css
│
├── index.html
├── package.json
└── vite.config.js
```

---

# 27. Developer Workflow

Workflow yang diinginkan:

### Membuat dokumentasi baru

1. Buat file:

```text
public/docs/update-dashboard.md
```

2. Tambahkan entry ke:

```text
public/manifest.json
```

3. Commit/publish perubahan.

Jika deployment menggunakan static host yang otomatis melakukan build, build tetap dapat dilakukan oleh deployment pipeline.

Namun tidak perlu membuat project baru.

---

# 28. Example Manifest

```json
{
  "documents": [
    {
      "slug": "update-dashboard",
      "file": "/docs/update-dashboard.md",
      "title": "Update Dashboard",
      "description": "Perubahan dan penyesuaian dashboard.",
      "date": "2026-08-25"
    },
    {
      "slug": "update-login",
      "file": "/docs/update-login.md",
      "title": "Update Login",
      "description": "Perubahan workflow login.",
      "date": "2026-08-20"
    }
  ]
}
```

---

# 29. Acceptance Criteria

Improvement dianggap berhasil apabila:

* [ ] Satu deployment dapat menampilkan lebih dari satu Markdown.
* [ ] Setiap Markdown memiliki URL/slug sendiri.
* [ ] Router dapat membaca pathname.
* [ ] Router dapat resolve Markdown berdasarkan manifest.
* [ ] Markdown dapat di-load menggunakan `fetch()`.
* [ ] Existing Markdown renderer tetap digunakan.
* [ ] DOMPurify tetap digunakan.
* [ ] External image URL dapat dirender.
* [ ] Relative/local image tetap dapat dirender.
* [ ] Image responsive.
* [ ] Dark mode tetap bekerja.
* [ ] TOC tetap bekerja.
* [ ] Copy code tetap bekerja.
* [ ] Syntax highlighting tetap bekerja.
* [ ] Document title dapat berubah berdasarkan document.
* [ ] Dokumentasi yang tidak ditemukan menampilkan custom 404.
* [ ] Homepage dapat menampilkan daftar dokumentasi.
* [ ] Previous/next navigation dapat digunakan jika diaktifkan.
* [ ] Tidak membutuhkan backend.
* [ ] Tidak membutuhkan database.
* [ ] Tidak membutuhkan framework frontend tambahan.
* [ ] Production tetap berupa static files.

---

# 30. Non-Goals

Jangan mengimplementasikan:

* CMS
* Markdown editor
* Database
* Backend API
* Authentication
* User accounts
* Server-side rendering
* Vue/React hanya untuk routing
* Documentation versioning kompleks
* Full-text search backend
* File upload system

Project harus tetap lightweight.

---

# 31. Final Architecture

Target akhir:

```text
                         STATIC HOST
                             │
                             ▼
                    ┌─────────────────┐
                    │ Documentation UI│
                    └────────┬────────┘
                             │
                        Simple Router
                             │
                 ┌───────────┼───────────┐
                 ▼           ▼           ▼
              doc A        doc B       doc C
                 │           │           │
                 └───────────┼───────────┘
                             ▼
                       Marked.js
                             │
                        DOMPurify
                             │
                             ▼
                    Custom Styled HTML
                             │
                             ▼
                     Browser Rendering
                             │
              ┌──────────────┴──────────────┐
              ▼                             ▼
        Local Markdown               External Images
              │                             │
          docs/*.md                   CDN/Object Storage
```

Tujuan akhir tetap:

> **Satu Markdown Renderer, banyak dokumentasi, satu deployment.**

Developer cukup menambahkan Markdown baru dan metadata-nya tanpa membuat project atau frontend baru.
