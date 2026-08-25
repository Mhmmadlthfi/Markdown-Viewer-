# Update Tampilan Halaman Hasil Desain - Prodev

Dalam rangka mengoptimalkan alur sistem, terdapat beberapa perubahan sebagai berikut:

## 1. Tombol Approval Internal Prodev (Review Internal)
Tombol untuk melakukan approval hasil desain dari sisi **internal Prodev** kini dipindahkan dari kolom `Status Prodev` ke kolom `Aksi`, dengan nama tombol **Review Internal**. Perubahan ini dilakukan agar kolom `Status Prodev` lebih fokus hanya menampilkan nama status.

## 2. Tombol Approval User/Pengaju Desain (Review User)
Tombol untuk melakukan approval dari sisi **user (eksternal/pengaju desain)** kini dipindahkan dari kolom `Status Prodev` ke kolom `Aksi`, dengan nama tombol **Review User**.

Perlu diperhatikan:
- Tombol **Review User** hanya akan muncul setelah pihak internal Prodev (Manager) telah melakukan approval terlebih dahulu.
- User tidak dapat melakukan approval desain jika data tersebut belum disetujui oleh Prodev Manager.

## Catatan Penting

**File/Gambar Desain** — File atau gambar desain hanya akan ditampilkan apabila status Prodev dan status BD keduanya sudah berstatus **Approve**.

**Untuk User (Pengaju Desain)** — Jangan langsung melakukan approval jika pihak terkait (customer) belum memberikan feedback. Silakan unduh file desain terlebih dahulu, bagikan kepada pihak terkait, dan lakukan approval setelah mendapatkan persetujuan dari mereka.

---

> **Catatan:** Istilah *User* digunakan karena ke depannya sistem Prodev akan digunakan secara general (tidak terbatas hanya untuk B2B). Oleh karena itu, penamaan seperti **BD** akan diperbarui menjadi **User** pada pembaruan berikutnya.