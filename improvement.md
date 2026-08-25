# Bug Fix — Markdown Heading Anchor Conflicts with Hash Router

## 1. Problem

Terdapat bug pada `DocumentationPage` pada saat user mengklik tombol/link anchor yang berada pada setiap heading Markdown.

Contoh Markdown:

```markdown
# Panduan Lengkap & Penjelasan Codebase Project
```

Heading tersebut memiliki tombol/link yang ketika diklik menghasilkan URL:

```text
http://localhost:3000/#panduan-lengkap-amp-penjelasan-codebase-project
```

URL tersebut salah untuk aplikasi ini karena project menggunakan **Hash-based SPA Router**.

Akibatnya browser/router menganggap URL tersebut sebagai route:

```text
/#panduan-lengkap-amp-penjelasan-codebase-project
```

dan akhirnya aplikasi dapat mengarah ke Home Page atau route yang tidak sesuai.

---

# 2. Expected Behavior

Ketika user mengklik link pada heading Markdown:

```text
Panduan Lengkap & Penjelasan Codebase Project
```

URL yang dihasilkan harus mempertahankan struktur Hash Router aplikasi.

Expected:

```text
http://localhost:3000/#/panduan-lengkap-amp-penjelasan-codebase-project
```

Perhatikan terdapat:

```text
#/
```

bukan:

```text
#
```

Namun, **jangan langsung memperbaiki dengan sekadar menambahkan `/` pada semua hash link**.

Pertama inspeksi bagaimana heading anchor saat ini dibuat dan bagaimana Hash Router aplikasi bekerja.

---

# 3. Important — Understand the Root Cause

Project menggunakan Hash Router dengan pola:

```text
/#/route
```

Contoh:

```text
/#/pembaruan-fitur-halaman-products
```

Sedangkan Markdown heading anchor secara default menggunakan:

```text
#heading-slug
```

Contoh:

```text
#panduan-lengkap-amp-penjelasan-codebase-project
```

Kedua konsep tersebut menggunakan fragment/hash URL sehingga berpotensi konflik.

Identifikasi terlebih dahulu:

* Markdown parser yang digunakan
* Cara heading ID dibuat
* Cara link/icon pada heading dibuat
* Cara router membaca `window.location.hash`
* Apakah ada utility/helper khusus untuk anchor
* Apakah ada logic `slugify`
* Apakah link heading menggunakan `href="#..."`

---

# 4. Desired Behavior

Tujuan utama adalah:

> Klik anchor pada heading harus melakukan navigasi/scroll ke heading tersebut tanpa dianggap sebagai route baru oleh SPA router.

Dengan kata lain, anchor heading harus tetap berada di halaman dokumentasi yang sedang dibaca.

Contoh:

```text
Current page:

http://localhost:3000/#/pembaruan-fitur-halaman-products
```

User klik heading:

```text
Panduan Lengkap & Penjelasan Codebase Project
```

Maka aplikasi harus tetap berada pada dokumentasi yang sama dan melakukan scroll/focus ke heading tersebut.

---

# 5. Important Architecture Consideration

Jangan menganggap bahwa solusi terbaik adalah:

```html
href="#/panduan-lengkap..."
```

karena URL tersebut sebenarnya terlihat seperti route baru bagi Hash Router.

Jika menggunakan:

```text
/#/panduan-lengkap...
```

router dapat menganggap:

```text
panduan-lengkap...
```

sebagai slug/document route.

Padahal yang diinginkan adalah:

```text
Current documentation
        ↓
Scroll to heading
```

bukan:

```text
Current documentation
        ↓
Navigate to another route
```

---

# 6. Recommended Solution

Gunakan mekanisme anchor yang kompatibel dengan Hash Router.

Sebelum implementasi, pilih solusi yang paling sesuai dengan architecture existing.

Salah satu pendekatan yang direkomendasikan adalah menggunakan `id` pada heading dan melakukan scrolling secara programmatic tanpa mengubah `window.location.hash` menjadi route.

Contoh:

```html
<h1 id="panduan-lengkap-amp-penjelasan-codebase-project">
    Panduan Lengkap & Penjelasan Codebase Project
</h1>
```

Kemudian tombol anchor dapat menggunakan event handler:

```javascript
element.scrollIntoView({
    behavior: 'smooth'
});
```

Dengan pendekatan ini, router tidak terganggu.

---

# 7. Alternative Solution

Jika existing implementation memang membutuhkan URL fragment agar anchor dapat di-share/bookmark, implementasikan mekanisme hash yang kompatibel dengan router.

Namun pastikan:

```text
Router Hash
    #/route
```

tidak tertukar dengan:

```text
Heading Anchor
    #heading
```

Jika menggunakan hash untuk heading, router harus dapat membedakan:

```text
#/document-slug
```

dari:

```text
#heading
```

dan tidak menganggap heading anchor sebagai document route.

Jangan mengubah router secara besar-besaran hanya untuk memperbaiki bug ini jika masalah dapat diselesaikan di MarkdownRenderer/heading-anchor implementation.

---

# 8. Preserve Heading IDs

Slug generation heading harus tetap konsisten.

Contoh:

```markdown
# Panduan Lengkap & Penjelasan Codebase Project
```

tetap menghasilkan:

```html
id="panduan-lengkap-amp-penjelasan-codebase-project"
```

Jangan mengubah algoritma slugification jika tidak diperlukan.

Existing behavior seperti:

```text
&
→ amp
```

harus tetap dipertahankan jika memang merupakan behavior existing.

---

# 9. Preserve Markdown Rendering

Jangan mengubah Markdown parser secara keseluruhan.

Fokus perubahan hanya pada:

```text
Heading
    ↓
Heading ID
    ↓
Heading Anchor Link
    ↓
Navigation / Scroll behavior
```

Jangan sampai bug fix ini merusak:

* Markdown rendering
* Code block
* Syntax highlighting
* Table of Contents
* Image rendering
* Links
* Lists
* Blockquotes
* Sanitization
* Existing document navigation

---

# 10. Table of Contents Compatibility

Pastikan bug fix tetap kompatibel dengan Table of Contents.

Jika TOC saat ini menggunakan heading ID seperti:

```text
#section-configuration
```

maka klik TOC harus tetap:

```text
scroll ke heading
```

dan tidak menyebabkan router berpindah ke Home Page.

Periksa apakah TOC menggunakan mekanisme yang sama dengan heading anchor.

Jika iya, sebaiknya gunakan satu mekanisme scrolling yang konsisten.

---

# 11. Browser Back / Forward

Jangan membuat setiap klik heading anchor menghasilkan perubahan route yang dianggap sebagai navigasi dokumentasi.

Jika implementasi menggunakan `scrollIntoView()`, browser history tidak perlu berubah.

Jika tetap menggunakan fragment URL, pastikan perubahan fragment tidak dianggap sebagai document route oleh application router.

---

# 12. User Reading Mode

Bug fix harus berlaku pada kedua mode:

### Developer Mode

```text
/#/pembaruan-fitur-halaman-products
```

Heading anchor harus bekerja.

### User Reading Mode

```text
/#/read/pembaruan-fitur-halaman-products
```

Heading anchor juga harus bekerja.

Klik heading anchor dalam User Reading Mode tidak boleh:

* Keluar dari User Reading Mode
* Pergi ke Home
* Membuka dokumentasi lain
* Mengubah mode menjadi Developer Mode

---

# 13. Example

Current URL:

```text
http://localhost:3000/#/pembaruan-fitur-halaman-products
```

Heading:

```markdown
# Panduan Lengkap & Penjelasan Codebase Project
```

Expected:

```text
Click heading link
        ↓
Scroll to:
#panduan-lengkap-amp-penjelasan-codebase-project
        ↓
Remain on:
http://localhost:3000/#/pembaruan-fitur-halaman-products
```

Tidak boleh menjadi:

```text
http://localhost:3000/#panduan-lengkap-amp-penjelasan-codebase-project
```

dan tidak boleh menjadi:

```text
http://localhost:3000/#/panduan-lengkap-amp-penjelasan-codebase-project
```

karena yang kedua dapat dianggap sebagai document route.

---

# 14. Important Clarification

Walaupun URL yang diharapkan sebelumnya terlihat seperti:

```text
http://localhost:3000/#/panduan-lengkap-amp-penjelasan-codebase-project
```

**jangan menerapkan format tersebut secara membabi buta.**

URL tersebut memang memiliki `#/`, tetapi pada architecture Hash Router saat ini:

```text
#/panduan-lengkap-amp-penjelasan-codebase-project
```

kemungkinan besar tetap dianggap sebagai route/document.

Yang sebenarnya dibutuhkan adalah:

> Heading anchor harus melakukan in-page navigation/scroll tanpa dianggap sebagai route oleh Hash Router.

Oleh karena itu, prioritaskan **correct behavior** daripada sekadar memperbaiki URL dengan menambahkan `/`.

---

# 15. Acceptance Criteria

## Heading Anchor

* [ ] Klik anchor pada heading tidak mengarah ke Home Page.
* [ ] Klik anchor tetap berada pada dokumentasi yang sedang dibaca.
* [ ] Heading menjadi target scroll yang benar.
* [ ] Smooth scrolling tetap berfungsi jika sebelumnya tersedia.
* [ ] Heading ID tetap konsisten.

## Hash Router

* [ ] Hash Router tetap bekerja.
* [ ] `/` tetap bekerja.
* [ ] `/#/<document-slug>` tetap bekerja.
* [ ] `/#/read/<document-slug>` tetap bekerja.
* [ ] Heading anchor tidak dianggap sebagai document route.
* [ ] Tidak ada perubahan routing yang tidak diperlukan.

## Table of Contents

* [ ] TOC tetap dapat melakukan scroll ke heading.
* [ ] TOC tidak menyebabkan navigasi ke Home.
* [ ] TOC tetap bekerja pada Developer Mode.
* [ ] TOC tetap bekerja pada User Reading Mode.

## User Reading Mode

* [ ] Heading anchor tetap bekerja.
* [ ] Tidak keluar dari User Reading Mode.
* [ ] Tidak membuka dokumentasi lain.
* [ ] Tidak mengubah route document secara tidak sengaja.

## Regression

* [ ] Markdown rendering tetap normal.
* [ ] Code block tetap normal.
* [ ] Syntax highlighting tetap normal.
* [ ] Links tetap normal.
* [ ] Images tetap normal.
* [ ] Dark mode tetap normal.
* [ ] Light mode tetap normal.
* [ ] Production build berhasil.
* [ ] Tidak ada console error.

---

# 16. Final Instruction

Sebelum melakukan perubahan:

1. Inspect `MarkdownRenderer` dan component terkait heading.
2. Inspect bagaimana heading ID/slug dibuat.
3. Inspect bagaimana heading link/icon saat ini dibuat.
4. Inspect router Hash Router.
5. Inspect Table of Contents implementation.
6. Tentukan titik perbaikan paling kecil.
7. Implementasikan fix tanpa mengubah architecture router secara besar-besaran.
8. Test Developer Mode dan User Reading Mode.
9. Test TOC dan heading anchor.
10. Jalankan production build untuk memastikan tidak ada regression.

Prioritaskan solusi yang paling sederhana dan maintainable.

**Jangan hanya menambahkan `/` ke href tanpa memahami konflik antara Markdown fragment dan Hash Router.**