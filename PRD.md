# PRD — Local Documentation Management

## 1. Overview

Tambahkan fitur **Local Documentation Management** pada Markdown Documentation Renderer.

Fitur ini ditujukan khusus untuk membantu developer mengelola dokumentasi ketika project sedang dijalankan di **local development environment**.

Saat ini workflow menambahkan dokumentasi baru masih dilakukan secara manual:

```text
Local Project
    ↓
Tambahkan file .md ke public/docs
    ↓
Edit public/manifest.json
    ↓
npm run build
    ↓
Deploy hasil build
```

Workflow tersebut sebenarnya sudah sederhana, tetapi dapat dibuat lebih nyaman dengan menyediakan halaman management di dalam aplikasi.

Target workflow baru:

```text
Local Development
    ↓
Documentation Management
    ↓
Create / Edit / Delete Documentation
    ↓
System mengubah:
    ├── public/docs/*.md
    └── public/manifest.json
    ↓
Developer menjalankan npm run build
    ↓
Deploy
```

Fitur ini **hanya digunakan pada local development**.

---

# 2. Important Scope

Fitur ini BUKAN CMS production.

Fitur ini BUKAN online documentation management.

Fitur ini BUKAN backend production.

Fitur ini hanya merupakan:

> **Developer utility untuk mempermudah pengelolaan file Markdown dan manifest ketika project dijalankan secara lokal.**

Production deployment tetap menggunakan static build seperti sebelumnya.

---

# 3. Existing Architecture

Project saat ini:

```text
React
Vite
Tailwind CSS
Markdown Renderer
Hash Router
```

Dokumentasi disimpan di:

```text
public/docs/
```

Metadata dokumentasi disimpan di:

```text
public/manifest.json
```

Contoh:

```text
public/
├── docs/
│   ├── document-a.md
│   ├── document-b.md
│   └── document-c.md
│
└── manifest.json
```

---

# 4. Expected Workflow

Developer menjalankan:

```bash
npm run dev
```

Kemudian membuka:

```text
/#/admin/documents
```

atau route management lain yang sesuai dengan routing architecture existing.

Developer melihat daftar dokumentasi.

Developer dapat:

```text
Create
Read
Update
Delete
```

Setelah perubahan selesai:

```bash
npm run build
```

Kemudian hasil build di-deploy seperti workflow existing.

---

# 5. Local-Only Requirement

Documentation Management hanya boleh tersedia ketika aplikasi berjalan pada development environment.

Contoh:

```text
npm run dev
    ↓
Admin Management tersedia
```

Sedangkan:

```text
npm run build
    ↓
Production build
    ↓
Admin Management tidak tersedia
```

Jangan membuat fitur management ikut tersedia pada production build.

---

# 6. Detect Development Environment

Gunakan mekanisme environment Vite yang sudah tersedia.

Contoh konsep:

```javascript
import.meta.env.DEV
```

Gunakan environment detection yang sesuai dengan Vite.

Jangan hanya mengandalkan:

```javascript
window.location.hostname === 'localhost'
```

karena developer dapat menjalankan development server melalui:

```text
127.0.0.1
LAN IP
custom local hostname
```

Yang menjadi source of truth adalah:

```text
Vite Development Environment
```

---

# 7. Production Safety

Production build tidak boleh memiliki kemampuan untuk:

```text
write public/docs
write manifest.json
delete markdown files
modify documentation metadata
```

Feature management harus dihilangkan atau dinonaktifkan ketika:

```javascript
import.meta.env.PROD === true
```

Jika user mencoba membuka route admin pada production, tampilkan halaman yang sesuai, misalnya:

```text
Documentation Management is only available in development mode.
```

atau gunakan existing 404 behavior.

---

# 8. Management Page

Buat halaman:

```text
Documentation Management
```

Dengan tabel sederhana.

Contoh:

```text
┌────────────────────────────────────────────────────────────────────┐
│ Documentation Management                              [+ New]      │
├────────────────────────────────────────────────────────────────────┤
│ Title                  │ Slug                  │ Date       │ Action │
├────────────────────────┼───────────────────────┼────────────┼────────┤
│ Product Update         │ product-update        │ 25 Aug 26  │ Edit   │
│ Codebase Guide         │ codebase-guide        │ 24 Aug 26  │ Edit   │
│ API Documentation      │ api-documentation     │ 20 Aug 26  │ Edit   │
└────────────────────────────────────────────────────────────────────┘
```

Action minimal:

```text
Edit
Delete
```

Create menggunakan tombol:

```text
+ New Documentation
```

---

# 9. Documentation Data

Gunakan `public/manifest.json` sebagai source of truth untuk metadata.

Jangan membuat database baru.

Contoh manifest:

```json
{
  "documents": [
    {
      "slug": "pembaruan-fitur-halaman-products",
      "title": "Pembaruan Fitur Halaman Products",
      "description": "Dokumentasi perubahan fitur Products.",
      "date": "2026-08-25",
      "file": "/docs/pembaruan-fitur-halaman-products.md"
    }
  ]
}
```

Pertahankan schema existing.

Jangan mengubah struktur manifest tanpa alasan.

---

# 10. Create Documentation

Form Create Documentation minimal memiliki:

### Title

```text
Pembaruan Fitur Halaman Products
```

Required.

---

### Slug

```text
pembaruan-fitur-halaman-products
```

Slug dapat dibuat otomatis berdasarkan title.

Developer tetap dapat melakukan editing manual.

Rules:

* lowercase
* URL-friendly
* no whitespace
* no invalid route characters
* unique

Jika slug sudah ada:

```text
A documentation with this slug already exists.
```

---

### Description

Digunakan pada documentation card.

Contoh:

```text
Dokumentasi perubahan fitur pada halaman Products.
```

---

### Date

Default ke tanggal saat ini.

Developer dapat mengubahnya.

Gunakan format yang sudah digunakan oleh manifest existing.

---

### Markdown File

Developer memilih:

```text
.md
```

file dari komputer.

---

# 11. Markdown Upload

Ketika developer melakukan Create:

```text
Selected Markdown
        ↓
Validate
        ↓
Copy to:
public/docs/
```

Contoh:

```text
Selected:

pembaruan-products.md

↓

public/docs/pembaruan-products.md
```

Nama file sebaiknya mengikuti slug.

Contoh:

```text
slug:
pembaruan-fitur-halaman-products

↓

public/docs/pembaruan-fitur-halaman-products.md
```

Dengan demikian:

```text
manifest.json
```

dapat menggunakan:

```json
{
  "file": "/docs/pembaruan-fitur-halaman-products.md"
}
```

---

# 12. File Size Limit

Maximum Markdown file size:

```text
2 MB
```

Jika file:

```text
<= 2 MB
```

maka diperbolehkan.

Jika:

```text
> 2 MB
```

tolak upload.

Tampilkan:

```text
Markdown file must not exceed 2 MB.
```

Buat constant:

```javascript
MAX_MARKDOWN_FILE_SIZE = 2 * 1024 * 1024;
```

Jangan hardcode angka tersebut di banyak tempat.

---

# 13. File Validation

Validasi:

```text
Extension
    ↓
.md

Size
    ↓
<= 2 MB

Content
    ↓
Not empty
```

Jika file bukan Markdown:

```text
Only .md files are allowed.
```

Jika kosong:

```text
Markdown file cannot be empty.
```

Jika terlalu besar:

```text
Markdown file must not exceed 2 MB.
```

---

# 14. Create Operation

Create harus melakukan dua perubahan:

```text
1. Save Markdown
2. Update manifest.json
```

Contoh:

```text
Before:

public/docs/
    existing.md

manifest.json
    existing document
```

Setelah Create:

```text
public/docs/
    existing.md
    new-document.md

manifest.json
    existing document
    new document
```

---

# 15. Important — Atomic Operation

Perhatikan kemungkinan:

```text
Markdown berhasil dibuat
        ↓
manifest gagal diperbarui
```

atau:

```text
manifest berhasil diperbarui
        ↓
Markdown gagal dibuat
```

Hindari kondisi tersebut.

Jika operasi kedua gagal, lakukan rollback terhadap operasi pertama jika memungkinkan.

Contoh:

```text
Create Markdown
      ↓
Update Manifest
      ↓
FAIL
      ↓
Delete Markdown
```

Tujuannya agar:

```text
public/docs
```

dan:

```text
manifest.json
```

tetap konsisten.

---

# 16. Update Documentation

Developer dapat melakukan Edit.

Minimal metadata yang dapat diedit:

```text
Title
Slug
Description
Date
Markdown File
```

Jika Markdown file tidak diganti:

```text
Existing .md
    ↓
Keep existing file
```

Jika Markdown file diganti:

```text
New .md
    ↓
Replace existing .md
```

---

# 17. Slug Change

Jika developer mengubah slug:

```text
old-slug
```

menjadi:

```text
new-slug
```

pastikan:

```text
old markdown file
```

juga di-rename menjadi:

```text
new-slug.md
```

dan manifest diperbarui:

```json
{
  "slug": "new-slug",
  "file": "/docs/new-slug.md"
}
```

Jangan meninggalkan file lama sebagai orphan.

---

# 18. Delete Documentation

Developer dapat menghapus dokumentasi.

Delete harus menghapus:

```text
manifest entry
```

dan:

```text
public/docs/<slug>.md
```

Contoh:

```text
Delete:

pembaruan-products
```

Maka:

```text
public/docs/pembaruan-products.md
```

dihapus.

Dan entry terkait di:

```text
manifest.json
```

juga dihapus.

---

# 19. Delete Confirmation

Jangan langsung menghapus dokumentasi ketika tombol Delete ditekan.

Tampilkan confirmation:

```text
Delete Documentation?

Pembaruan Fitur Products

This will remove:
- Documentation metadata
- Markdown file

This action cannot be undone.

[Cancel] [Delete]
```

Karena operasi ini benar-benar menghapus file dari local project.

---

# 20. File Safety

Jangan mengizinkan user memasukkan path arbitrer.

Jangan menerima:

```text
../../something.md
```

atau:

```text
../../../manifest.json
```

Slug dan filename harus di-normalize dan dibatasi pada:

```text
public/docs/
```

Tidak boleh ada path traversal.

Contoh:

```text
../../
../
/
\
```

harus ditolak atau tidak pernah digunakan sebagai raw filesystem path.

---

# 21. Important Technical Requirement

Karena browser tidak dapat secara normal menulis:

```text
public/docs/
```

dan:

```text
public/manifest.json
```

secara langsung, implementasi harus menggunakan mekanisme **development-side**.

Gunakan kemampuan Vite development server.

Contoh arsitektur:

```text
React Admin UI
      ↓
Local Development API
      ↓
Vite Dev Server Middleware / Plugin
      ↓
Node.js filesystem
      ↓
public/docs/
public/manifest.json
```

API ini hanya tersedia ketika:

```text
npm run dev
```

berjalan.

---

# 22. No Production Backend

Jangan membuat Express server terpisah.

Jangan membuat backend production.

Jangan menambahkan database.

Jangan menambahkan authentication.

Gunakan Vite development server/plugin jika memungkinkan.

Tujuannya:

```text
Development
    React
    +
    Vite Dev Server
    +
    Local filesystem

Production
    Static files only
```

---

# 23. Suggested Development API

Endpoint internal development dapat dibuat seperti:

```text
GET    /__dev/docs
POST   /__dev/docs
PUT    /__dev/docs/:slug
DELETE /__dev/docs/:slug
```

Nama endpoint bukan mandatory.

Gunakan naming yang paling sesuai dengan implementation existing.

Endpoint tersebut hanya boleh aktif pada development server.

---

# 24. File Upload Request

Create request dapat mengirim:

```text
metadata
+
markdown file
```

Contoh konsep:

```text
POST /__dev/docs
Content-Type: multipart/form-data
```

Fields:

```text
title
slug
description
date
file
```

Vite middleware kemudian:

```text
validate request
        ↓
validate metadata
        ↓
validate file
        ↓
write markdown
        ↓
update manifest
```

---

# 25. Do Not Expose Arbitrary Filesystem API

Jangan membuat API seperti:

```text
POST /write-file
{
    "path": "../../../..."
}
```

atau:

```text
POST /delete-file
{
    "path": "..."
}
```

API harus memiliki operasi yang sangat spesifik:

```text
Create Documentation
Update Documentation
Delete Documentation
```

Filesystem path harus ditentukan oleh server-side implementation.

---

# 26. Home Page Integration

Setelah Create berhasil:

```text
Documentation Management
        ↓
Create
        ↓
Success
        ↓
Manifest updated
        ↓
Documentation list refreshed
```

Home Page harus dapat melihat dokumentasi baru tanpa restart aplikasi jika memungkinkan.

Namun jika Vite/static asset behavior menyebabkan perlu reload, lakukan:

```text
window.location.reload()
```

atau mekanisme refresh data yang paling sesuai.

Tidak perlu melakukan build otomatis.

---

# 27. Build Workflow

Setelah developer selesai melakukan management:

```text
npm run build
```

tetap dilakukan secara manual.

Expected workflow:

```text
1. npm run dev

2. Open:
   /#/admin/documents

3. Create/Edit/Delete documentation

4. Verify documentation

5. Stop dev server

6. npm run build

7. Deploy build output
```

Jangan menambahkan automatic production deployment.

---

# 28. Developer UX

Management page sebaiknya memberikan informasi bahwa fitur ini hanya local development.

Contoh subtle indicator:

```text
Development Documentation Management
```

atau:

```text
Local Development Only
```

Jangan membuat warning yang terlalu besar sehingga mengganggu.

Tujuannya membantu developer memahami bahwa perubahan dilakukan langsung terhadap file project.

---

# 29. Table Features

Tabel cukup sederhana.

Kolom minimal:

```text
Title
Slug
Date
Actions
```

Optional:

```text
Markdown File
Updated At
```

Tidak perlu pagination untuk tahap pertama.

Jumlah dokumentasi kemungkinan masih relatif kecil.

---

# 30. Search

Search belum wajib.

Jika implementation mudah, dapat ditambahkan simple client-side search.

Namun jangan menambahkan kompleksitas seperti:

```text
server-side search
pagination API
database indexing
```

karena tidak diperlukan.

---

# 31. Existing User Reading Feature

Dokumentasi yang dibuat melalui management page harus otomatis kompatibel dengan fitur yang sudah ada.

Contoh:

```text
Normal:

/#/pembaruan-fitur-halaman-products

User Reading:

/#/read/pembaruan-fitur-halaman-products
```

Semua behavior existing harus tetap berlaku.

---

# 32. Existing Home Page Actions

Documentation card tetap memiliki fitur existing:

```text
Baca
User Reading
Copy Reading Link
```

Dokumentasi baru harus otomatis mendapatkan behavior yang sama.

Tidak perlu membuat implementation khusus untuk document yang baru dibuat.

---

# 33. No Image Upload

Fitur ini hanya menerima:

```text
Markdown
```

Tidak perlu:

```text
Image upload
Asset upload
Attachment upload
```

Markdown tetap dapat menggunakan external image URL.

Contoh:

```markdown
![Screenshot](https://example.com/image.png)
```

Hal ini menjaga ukuran repository/build tetap kecil.

---

# 34. Error Handling

Handle minimal:

### Duplicate slug

```text
A documentation with this slug already exists.
```

### Invalid file

```text
Only Markdown (.md) files are allowed.
```

### File too large

```text
Markdown file must not exceed 2 MB.
```

### Empty Markdown

```text
Markdown file cannot be empty.
```

### File write failure

```text
Failed to save Markdown file.
```

### Manifest write failure

```text
Failed to update manifest.
```

### Delete failure

```text
Failed to delete documentation.
```

Jangan menampilkan raw filesystem exception kepada user.

---

# 35. Architecture Principles

Implementasi harus mengikuti prinsip:

```text
UI
 ↓
Development Documentation API
 ↓
Filesystem
```

Jangan:

```text
UI
 ↓
Direct filesystem access
```

karena browser tidak memiliki akses tersebut.

Dan jangan:

```text
React
 ↓
Production Backend
```

karena fitur ini hanya dibutuhkan pada local development.

---

# 36. Acceptance Criteria

## Environment

* [ ] Management page hanya tersedia pada development.
* [ ] Production build tidak menyediakan management functionality.
* [ ] Tidak ada production backend yang diperlukan.

## Create

* [ ] Developer dapat membuat dokumentasi.
* [ ] Title wajib.
* [ ] Slug dapat dibuat otomatis.
* [ ] Slug dapat diedit.
* [ ] Duplicate slug ditolak.
* [ ] Description dapat disimpan.
* [ ] Date dapat disimpan.
* [ ] Markdown `.md` dapat di-upload.
* [ ] Maximum file size 2 MB.
* [ ] File kosong ditolak.
* [ ] Markdown disimpan ke `public/docs/`.
* [ ] Manifest diperbarui.

## Read

* [ ] Semua dokumentasi existing tetap muncul.
* [ ] Dokumentasi baru muncul pada list.
* [ ] Markdown baru dapat dirender.

## Update

* [ ] Metadata dapat diedit.
* [ ] Markdown dapat diganti.
* [ ] Slug dapat diubah.
* [ ] File Markdown mengikuti slug baru.
* [ ] Tidak ada orphan file.

## Delete

* [ ] Confirmation ditampilkan.
* [ ] Manifest entry dihapus.
* [ ] Markdown file dihapus.
* [ ] Tidak meninggalkan orphan file.

## Safety

* [ ] Tidak ada arbitrary filesystem access.
* [ ] Path traversal dicegah.
* [ ] API development hanya aktif pada local development server.
* [ ] Tidak ada credentials.
* [ ] Tidak ada database.

## Existing Features

* [ ] Normal documentation mode tetap bekerja.
* [ ] User Reading Mode tetap bekerja.
* [ ] Copy Reading Link tetap bekerja.
* [ ] Table of Contents tetap bekerja.
* [ ] Code block tetap bekerja.
* [ ] Image URL tetap bekerja.
* [ ] Dark mode tetap bekerja.
* [ ] Light mode tetap bekerja.

## Build

* [ ] `npm run build` tetap berhasil.
* [ ] Production build tetap static.
* [ ] Tidak ada development API yang ikut menjadi production backend.
* [ ] Tidak ada console error.

---

# 37. Final Architecture

Target:

```text
                    LOCAL DEVELOPMENT
                           │
                    npm run dev
                           │
                    ┌──────┴──────┐
                    │             │
                    ▼             ▼
               React App     Vite Dev Server
                    │             │
                    │        Local API
                    │             │
                    └──────┬──────┘
                           │
                           ▼
                    Filesystem
                           │
                  ┌────────┴────────┐
                  │                 │
                  ▼                 ▼
          public/manifest.json   public/docs/
                                      │
                                  *.md files


                    PRODUCTION
                       │
                  npm run build
                       │
                       ▼
                  Static Build
                       │
                       ▼
                Deploy as usual
```

---

# 38. Final Requirement

Implement fitur ini sebagai **developer convenience tool**, bukan CMS production.

Tujuan akhirnya adalah mengubah workflow developer dari:

```text
Manual:

1. Buat file .md
2. Copy ke public/docs
3. Edit manifest.json
4. npm run build
5. Deploy
```

menjadi:

```text
Development:

1. Open Documentation Management
2. Create/Edit/Delete documentation
3. Verify result
4. npm run build
5. Deploy
```

Fitur ini harus tetap sederhana.

Jangan menambahkan:

* Database
* Authentication
* Production backend
* Cloud storage
* CMS architecture
* Deployment automation

karena belum diperlukan.

Fokus pada:

> **Mempermudah developer memanipulasi `public/docs/*.md` dan `public/manifest.json` secara lokal melalui UI, sementara production tetap menjadi static application seperti sebelumnya.**