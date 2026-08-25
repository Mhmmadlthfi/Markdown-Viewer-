# Improvement — User Reading Action & Copy Link on Documentation Cards

## 1. Overview

Lakukan improvement pada **Home Page**, khususnya pada setiap card yang menampilkan daftar dokumentasi.

Saat ini setiap documentation card sudah memiliki tombol:

```text
Baca
````

yang membuka dokumentasi dalam **normal/developer mode**.

Sekarang tambahkan kemampuan untuk:

1. Membuka dokumentasi langsung dalam **User Reading Mode**
2. Menyalin URL **User Reading Mode** ke clipboard

Contoh:

```text
Normal / Developer Mode

/#/pembaruan-fitur-halaman-products
```

User Reading Mode:

```text
/#/read/pembaruan-fitur-halaman-products
```

---

# 2. Important — Inspect Existing UI First

Sebelum melakukan perubahan kode, **inspeksi terlebih dahulu implementasi Home Page dan documentation card yang sekarang**.

Pahami:

* Struktur component card
* Tombol `Baca` yang sudah ada
* Layout card
* Responsive behavior
* Typography
* Icon system yang digunakan
* Design system/theme
* Dark mode
* Spacing
* Existing hover state
* Existing button styles

Jangan langsung menambahkan dua tombol baru tanpa mempertimbangkan hierarchy dan layout.

Tujuan utama improvement ini adalah:

> Menambahkan fitur User Reading tanpa membuat documentation card terlihat penuh, berantakan, atau terlalu banyak tombol.

---

# 3. Existing Behavior

Saat ini card kurang lebih memiliki:

```text
┌──────────────────────────────────────┐
│ Pembaruan Fitur Products             │
│                                      │
│ Deskripsi dokumentasi...             │
│                                      │
│ 25 August 2026                       │
│                                      │
│                         [ Baca ]     │
└──────────────────────────────────────┘
```

Tombol:

```text
Baca
```

harus tetap membuka:

```text
/#/<slug>
```

yaitu **Developer/Normal Mode**.

Jangan mengubah behavior tombol `Baca`.

---

# 4. New Features

Tambahkan dua capability baru.

## A. User Reading

User dapat membuka dokumentasi langsung dalam User Reading Mode.

Contoh:

```text
/#/read/pembaruan-fitur-halaman-products
```

Action ini harus menggunakan routing User Reading Mode yang sudah diimplementasikan sebelumnya.

Jangan membuat mekanisme User Reading Mode baru.

Gunakan router/mode abstraction yang sudah ada.

---

## B. Copy User Reading Link

Tambahkan action untuk menyalin URL User Reading Mode.

Contoh URL yang harus disalin:

```text
https://example.com/#/read/pembaruan-fitur-halaman-products
```

Setelah user melakukan copy:

```text
Copied!
```

atau feedback visual lain yang konsisten dengan design system aplikasi harus ditampilkan sementara.

Jangan hanya melakukan:

```javascript
navigator.clipboard.writeText(...)
```

tanpa memberikan feedback kepada user.

---

# 5. Critical Requirement — URL Must Be Environment-Aware

URL User Reading yang di-copy **tidak boleh di-hardcode**.

Jangan melakukan:

```javascript
const url = `https://example.com/#/read/${slug}`;
```

dan jangan mengasumsikan domain tertentu.

URL harus otomatis mengikuti environment tempat aplikasi sedang dijalankan.

Contoh:

### Local Development

Jika aplikasi berjalan:

```text
http://localhost:5173/
```

hasil copy:

```text
http://localhost:5173/#/read/pembaruan-fitur-halaman-products
```

### Office Server

Jika aplikasi berjalan:

```text
http://192.168.x.x/documentation/
```

atau domain internal:

```text
https://docs.company.local/
```

maka hasil copy harus menggunakan base URL tersebut.

### GitHub Pages

Jika aplikasi di-deploy pada:

```text
https://username.github.io/documentation/
```

maka hasil copy harus menjadi:

```text
https://username.github.io/documentation/#/read/pembaruan-fitur-halaman-products
```

### Netlify

Jika aplikasi berada di:

```text
https://my-documentation.netlify.app/
```

maka hasil copy:

```text
https://my-documentation.netlify.app/#/read/pembaruan-fitur-halaman-products
```

### Custom Domain

Jika nanti menggunakan:

```text
https://docs.example.com/
```

maka hasil copy:

```text
https://docs.example.com/#/read/pembaruan-fitur-halaman-products
```

---

# 6. Recommended URL Construction

Gunakan URL halaman saat ini sebagai dasar untuk menentukan origin/base path.

Perhatikan bahwa aplikasi menggunakan hash routing.

Contoh:

```text
https://example.com/docs/#/read/my-document
```

maka base path aplikasi adalah:

```text
https://example.com/docs/
```

dan URL User Reading:

```text
https://example.com/docs/#/read/my-document
```

Jangan menggunakan:

```text
window.location.origin
```

saja jika deployment dapat menggunakan subdirectory seperti GitHub Pages.

Pertimbangkan:

```text
origin
+
pathname/base path
+
hash route
```

dan pastikan hasilnya valid pada:

* localhost
* root deployment
* subdirectory deployment
* GitHub Pages
* Netlify
* custom domain
* existing office server

Gunakan browser API seperti `window.location` atau `URL` secara tepat daripada melakukan string concatenation yang rapuh.

---

# 7. Important — GitHub Pages

Berikan perhatian khusus terhadap GitHub Pages karena biasanya aplikasi Vite dapat di-deploy pada subpath:

```text
https://username.github.io/repository-name/
```

Bukan:

```text
https://username.github.io/
```

Pastikan tombol Copy Reading Link menghasilkan:

```text
https://username.github.io/repository-name/#/read/<slug>
```

bukan:

```text
https://username.github.io/#/read/<slug>
```

dan bukan:

```text
https://username.github.io/repository-name/read/<slug>
```

karena aplikasi menggunakan hash routing.

---

# 8. Do Not Hardcode Base URL

Jangan menggunakan:

```javascript
const BASE_URL = 'https://...';
```

Jangan menggunakan:

```javascript
const BASE_URL = import.meta.env.VITE_BASE_URL;
```

kecuali memang sudah ada kebutuhan arsitektural dan konfigurasi tersebut sudah digunakan oleh project.

Untuk kebutuhan ini, prioritaskan pendekatan yang otomatis membaca URL aplikasi yang sedang aktif.

---

# 9. UI / UX Design

Sebelum implementasi, evaluasi terlebih dahulu bagaimana action baru akan ditempatkan.

Existing card sudah memiliki:

```text
Baca
```

Jangan membuat card menjadi terlalu ramai seperti:

```text
[Baca] [User Reading] [Copy Link]
```

jika hal tersebut membuat visual card terlihat penuh.

Agent diperbolehkan menentukan layout terbaik berdasarkan design system yang sudah ada.

---

# 10. Recommended UI Direction

Pertimbangkan salah satu pendekatan berikut.

### Option A — Primary + Secondary Actions

```text
┌──────────────────────────────────────┐
│ Pembaruan Fitur Products             │
│                                      │
│ Deskripsi...                         │
│                                      │
│ [ Baca ]       [ User Reading ]      │
└──────────────────────────────────────┘
```

Copy link dapat menjadi icon action di dekat User Reading.

Contoh:

```text
[ Baca ] [ User Reading ] [ 🔗 ]
```

---

### Option B — Primary Action + More Actions

Jika card terlalu penuh, gunakan:

```text
[ Baca ]                         [ ⋮ ]
```

dan menu:

```text
┌─────────────────────┐
│ User Reading        │
│ Copy Reading Link   │
└─────────────────────┘
```

Pendekatan ini dapat membuat card lebih clean.

---

### Option C — Reading Link sebagai Secondary Action

Jika `Baca` merupakan primary developer action:

```text
[ Baca ]

User Reading
🔗 Copy Link
```

Namun jangan menggunakan layout ini jika membuat hierarchy card menjadi terlalu tinggi.

---

# 11. Design Priority

Saat menentukan UI, prioritaskan:

1. Existing design consistency
2. Simplicity
3. Readability
4. Responsive behavior
5. Clear action hierarchy
6. Minimal visual clutter

Jangan menambahkan UI hanya karena requirement menyebutkan dua fitur.

Tujuannya adalah **integrasi fitur yang natural**, bukan menambah sebanyak mungkin button.

---

# 12. Icon

Jika project sudah menggunakan icon library, gunakan icon dari library tersebut.

Contoh:

```text
User Reading → book / book-open / eye
Copy Link → link / copy
```

Jangan menambahkan icon library baru hanya untuk kebutuhan ini jika project sudah memiliki icon system.

Jika project belum menggunakan icon library, gunakan pendekatan yang paling konsisten dengan UI existing.

---

# 13. User Reading Button

Ketika user memilih:

```text
User Reading
```

navigasikan ke:

```text
/#/read/<slug>
```

Contoh:

```text
/#/read/pembaruan-fitur-halaman-products
```

Gunakan mekanisme routing existing.

Jangan melakukan full page reload jika existing router mendukung client-side navigation.

---

# 14. Copy Link Action

Ketika user memilih:

```text
Copy Reading Link
```

generate URL berdasarkan:

```text
Current Application Base URL
+
#/read/
+
document slug
```

Contoh:

```text
Current URL:

https://docs.example.com/#/pembaruan-fitur-halaman-products
```

hasil:

```text
https://docs.example.com/#/read/pembaruan-fitur-halaman-products
```

---

# 15. Clipboard

Gunakan Clipboard API jika tersedia:

```javascript
navigator.clipboard.writeText(url)
```

Setelah berhasil:

```text
Copy Reading Link
        ↓
Copied!
```

Feedback dapat berupa:

* perubahan label
* tooltip
* toast
* icon state

Gunakan mekanisme feedback yang paling konsisten dengan existing application.

---

# 16. Error Handling

Jika clipboard API gagal:

* Jangan membuat aplikasi crash
* Berikan feedback bahwa copy gagal
* Jika project sudah memiliki toast/notification mechanism, gunakan mekanisme tersebut

Contoh:

```text
Unable to copy link
```

Jangan menampilkan raw browser error kepada user.

---

# 17. Accessibility

Pastikan action baru tetap accessible.

Untuk icon-only button:

```html
aria-label="Copy user reading link"
```

atau label yang sesuai.

Pastikan:

* Keyboard accessible
* Focus state terlihat
* Tooltip tidak menjadi satu-satunya cara memahami action
* Button memiliki semantic HTML yang benar

---

# 18. Responsive Design

Pastikan card tetap nyaman digunakan pada:

### Desktop

```text
[Baca] [User Reading] [Copy]
```

atau layout yang dipilih.

### Mobile

Jangan memaksakan semua action dalam satu baris jika menyebabkan overflow.

Action dapat:

```text
[Baca]
[User Reading]
[Copy Link]
```

atau menggunakan menu/alternative layout.

Prioritaskan usability dibanding mempertahankan satu baris.

---

# 19. Component Architecture

Jangan membuat logic URL berada langsung di JSX card jika dapat dipisahkan dengan baik.

Pertimbangkan helper seperti:

```text
buildReadingUrl(slug)
```

atau utility yang sesuai dengan arsitektur existing project.

Contoh:

```javascript
const readingUrl = buildReadingUrl(document.slug);
```

Kemudian:

```javascript
await copyToClipboard(readingUrl);
```

Tujuannya agar:

* URL construction mudah dites
* Card component tetap bersih
* Logic dapat digunakan kembali

Namun jangan membuat abstraction berlebihan untuk fungsi yang sangat sederhana.

---

# 20. Do Not Duplicate Routing Logic

User Reading URL harus menggunakan definisi route yang sama dengan router existing.

Jangan membuat:

```text
Card URL Logic
      +
Router URL Logic
```

yang memiliki format berbeda.

Idealnya ada satu source of truth untuk struktur route.

Contoh:

```javascript
buildDocumentationRoute(slug)
buildReadingRoute(slug)
```

atau pendekatan setara sesuai arsitektur project.

---

# 21. Acceptance Criteria

## Documentation Card

* [ ] Existing card tetap terlihat rapi.
* [ ] Existing `Baca` button tetap berfungsi.
* [ ] User Reading action tersedia.
* [ ] Copy Reading Link action tersedia.
* [ ] Layout tidak terlihat overcrowded.
* [ ] Responsive pada desktop dan mobile.
* [ ] Dark mode tetap baik.
* [ ] Light mode tetap baik.

## User Reading

* [ ] User Reading membuka `/#/read/:slug`.
* [ ] Menggunakan router existing.
* [ ] Tidak membuat Markdown/document baru.
* [ ] Tidak melakukan full page reload jika tidak diperlukan.

## Copy Link

* [ ] Copy menghasilkan URL User Reading Mode.
* [ ] Tidak ada hardcoded domain.
* [ ] Localhost menghasilkan URL yang benar.
* [ ] Office server menghasilkan URL yang benar.
* [ ] Netlify menghasilkan URL yang benar.
* [ ] GitHub Pages root deployment menghasilkan URL yang benar.
* [ ] GitHub Pages subdirectory deployment menghasilkan URL yang benar.
* [ ] Custom domain menghasilkan URL yang benar.
* [ ] Existing base path tidak hilang.
* [ ] Hash routing tetap digunakan.
* [ ] Clipboard berhasil digunakan.
* [ ] User mendapat feedback setelah copy.
* [ ] Copy failure ditangani dengan baik.

## Architecture

* [ ] Tidak ada duplicate router logic.
* [ ] Tidak ada hardcoded base URL.
* [ ] URL builder dapat digunakan kembali.
* [ ] Tidak ada dependency baru yang tidak diperlukan.
* [ ] Existing functionality tidak rusak.

---

# 22. Verification Examples

Setelah implementasi, lakukan pengujian dengan contoh slug:

```text
pembaruan-fitur-halaman-products
```

### Local

Current:

```text
http://localhost:5173/
```

Expected:

```text
http://localhost:5173/#/read/pembaruan-fitur-halaman-products
```

### Subdirectory

Current:

```text
http://localhost:5173/documentation/
```

Expected:

```text
http://localhost:5173/documentation/#/read/pembaruan-fitur-halaman-products
```

### GitHub Pages

Current:

```text
https://username.github.io/my-documentation/
```

Expected:

```text
https://username.github.io/my-documentation/#/read/pembaruan-fitur-halaman-products
```

### Netlify

Current:

```text
https://my-documentation.netlify.app/
```

Expected:

```text
https://my-documentation.netlify.app/#/read/pembaruan-fitur-halaman-products
```

### Custom Domain

Current:

```text
https://docs.company.com/
```

Expected:

```text
https://docs.company.com/#/read/pembaruan-fitur-halaman-products
```

---

# 23. Final Requirement

Implement this improvement while preserving the existing Home Page design and architecture.

Before coding:

1. Inspect the existing documentation card.
2. Inspect the existing routing implementation.
3. Inspect the existing User Reading Mode implementation.
4. Inspect the existing icon/button system.
5. Determine the cleanest UI layout for the new actions.
6. Only then implement the feature.

The final result should make it very easy for the developer to perform:

```text
Documentation Card
        │
        ├── Baca
        │      ↓
        │   Developer Mode
        │
        ├── User Reading
        │      ↓
        │   User Reading Mode
        │
        └── Copy Reading Link
               ↓
        Copy shareable User Reading URL
```

The most important requirement is:

> **The copied User Reading URL must automatically use the application's actual deployed base URL/path and must work correctly across localhost, office server, GitHub Pages, Netlify, and custom domains without hardcoded domains.**