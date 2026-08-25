## Improvement — Sidebar Table of Contents Scrollbar

Lakukan improvement pada tampilan **scrollbar** di bagian **Sidebar Table of Contents**, khususnya pada sidebar yang menampilkan daftar heading/daftar isi dari dokumentasi.

Komponen yang kemungkinan menangani bagian ini adalah:

`src/components/layout/Sidebar.jsx`

Namun, **verifikasi terlebih dahulu struktur codebase dan pastikan komponen tersebut memang bertanggung jawab terhadap Table of Contents**. Jika implementasinya berada di komponen lain, gunakan komponen yang benar tanpa mengubah struktur secara tidak perlu.

### Tujuan

Perbaiki tampilan scrollbar pada area daftar isi agar terlihat lebih:

- Modern
- Minimalis
- Elegan
- Tidak terlalu mencolok
- Konsisten dengan desain keseluruhan aplikasi
- Tetap nyaman digunakan ketika daftar isi memiliki banyak item

### Ketentuan UI

Scrollbar hanya perlu diperbaiki pada **area scrollable Table of Contents**, bukan scrollbar seluruh halaman.

Gunakan pendekatan styling yang ringan dan tidak mengubah behavior scrolling.

Karakteristik yang diinginkan:

- Scrollbar berukuran relatif tipis
- Track scrollbar tidak terlalu mencolok
- Thumb scrollbar memiliki warna yang subtle
- Thumb memiliki border-radius sehingga terlihat rounded
- Berikan sedikit perubahan visual ketika scrollbar di-hover
- Tetap memiliki kontras yang cukup agar user mengetahui bahwa area tersebut dapat di-scroll
- Jangan menggunakan scrollbar dengan warna yang terlalu terang atau terlalu dominan
- Tampilan harus tetap baik pada Light Mode dan Dark Mode

### Behavior

Pastikan:

- Native scrolling tetap digunakan
- Tidak mengubah tinggi/lebar sidebar secara tidak perlu
- Tidak mengubah struktur Table of Contents
- Tidak mengubah fungsi navigasi TOC
- Tidak mengubah active heading/highlight behavior
- Tidak mengganggu responsive layout
- Tidak menambahkan library baru hanya untuk styling scrollbar

### Dark Mode

Scrollbar harus mengikuti theme aplikasi.

Contoh konsep:

**Light Mode**
- Track: sangat subtle
- Thumb: abu-abu lembut
- Hover: sedikit lebih gelap

**Dark Mode**
- Track: gelap/subtle
- Thumb: abu-abu gelap/terang secukupnya
- Hover: sedikit lebih terang

Gunakan warna yang sudah konsisten dengan design system/theme aplikasi jika tersedia. Jangan membuat warna baru yang tidak diperlukan.

### Implementasi

Prioritaskan CSS/Tailwind yang sudah digunakan oleh project.

Jika Tailwind tidak menyediakan utility yang diperlukan untuk custom scrollbar, gunakan custom CSS pada stylesheet yang sudah ada daripada menambahkan dependency baru.

Jangan membuat komponen scrollbar baru jika tidak diperlukan.

### Acceptance Criteria

- [ ] Scrollbar hanya berubah pada area Table of Contents.
- [ ] Scrollbar terlihat lebih modern dan minimalis.
- [ ] Light Mode memiliki styling yang sesuai.
- [ ] Dark Mode memiliki styling yang sesuai.
- [ ] Hover state scrollbar berfungsi.
- [ ] Scrolling tetap menggunakan behavior native.
- [ ] Tidak ada dependency baru.
- [ ] Tidak ada perubahan terhadap logic Table of Contents.
- [ ] Tidak ada perubahan terhadap routing/navigation.
- [ ] Tidak ada perubahan terhadap layout selain styling scrollbar.
- [ ] Pastikan tidak ada regression pada sidebar dan responsive layout.

Sebelum melakukan perubahan, inspeksi terlebih dahulu komponen dan stylesheet terkait untuk memahami implementasi Table of Contents yang sekarang. Lakukan perubahan seminimal mungkin dan gunakan styling yang konsisten dengan design system aplikasi yang sudah ada.