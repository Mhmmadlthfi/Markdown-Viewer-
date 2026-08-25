# Update Tampilan & Alur Halaman Hasil Desain — Prodev

Dokumentasi ini menjelaskan pembaruan alur kerja (*workflow*) dan penataan antarmuka (*UI/UX*) pada halaman **Hasil Desain Sistem Prodev**. Pembaruan ini berfokus pada refaktorisasi kolom tabel, pemisahan tanggung jawab tombol tindakan (*action buttons*), serta penegasan alur persetujuan bertingkat (*multi-tier approval*).

![Halaman Hasil Desain](./images/update-halaman-hasil-desain-prodev/foto1.PNG)
*Gambar: Tampilan Antarmuka Halaman Hasil Desain Sistem Prodev Terbaru.*

---

## 1. Tombol Approval Internal Prodev (Review Internal)

Tombol untuk melakukan persetujuan (*approval*) dari sisi **internal Prodev (Manager / PIC Prodev)** kini dipindahkan dari kolom `Status Prodev` ke kolom `Aksi` dengan label **`Review Internal`**.

> [!NOTE]
> **Tujuan Perubahan:** Memastikan kolom `Status Prodev` murni berfungsi sebagai indikator status (misal: `Approve`, `Pending`, `Revisi`) tanpa tercampur dengan tombol interaksi aksi.

### Rincian Perubahan:
- **Lokasi Lama**: Kolom `Status Prodev`.
- **Lokasi Baru**: Kolom `Aksi` (bersebelahan dengan tombol `Detail`).
- **Nama Aksi**: **`Review Internal`** (berwarna kuning / oranye).
- **Aksesibilitas**: Khusus digunakan oleh pihak internal tim Prodev untuk memvalidasi kelayakan teknis desain sebelum diteruskan ke pihak pemohon.

---

## 2. Tombol Approval User / Pengaju Desain (Review User)

Tombol untuk melakukan persetujuan dari sisi **user (eksternal / pengaju desain)** kini juga dialihkan ke kolom `Aksi` dengan penamaan baru **`Review User`**.

> [!IMPORTANT]
> **Alur Persetujuan Bertingkat (Syarat Wajib):**
> 1. Tombol **`Review User`** hanya akan aktif dan muncul setelah pihak internal Prodev (Manager) memberikan persetujuan (*Approve*) terlebih dahulu pada tahap *Review Internal*.
> 2. Pengaju desain (*User*) **tidak dapat melakukan approval** apabila berkas desain belum diverifikasi dan disetujui oleh Prodev Manager.

---

## 3. Matriks Alur Persetujuan & Visibilitas Berkas

Berikut adalah tabel matriks hak akses tombol aksi dan visibilitas berkas desain berdasarkan status pengajuan:

| Tahapan Alur | Status Internal Prodev | Status User (BD/Pengaju) | Tombol Aksi yang Tersedia | Status Berkas Desain |
| :--- | :---: | :---: | :--- | :---: |
| **Tahap 1: Pengajuan Baru** | `Pending` | `Pending` | `Detail`, `Review Internal` | 🔒 Terkunci (*Belum Di-Approve*) |
| **Tahap 2: Lolos Internal** | `Approve` | `Pending` | `Detail`, `Review User` | 🔒 Terkunci (*Menunggu User*) |
| **Tahap 3: Selesai (Final)** | `Approve` | `Approve` | `Detail` | 🔓 Terbuka (*File Desain Aktif*) |

---

## 4. Panduan & Prosedur Penting

### 🔒 Akses File & Gambar Desain
Berkas atau gambar aset desain beresolusi penuh hanya akan dibuka dan dapat diunduh apabila kedua belah pihak (**Status Prodev** dan **Status User/BD**) telah berstatus **`Approve`**.

### ⚠️ Prosedur Approval untuk Pengaju Desain (User)
> [!WARNING]
> **Pemberitahuan untuk Pengaju Desain:** Jangan langsung melakukan persetujuan (*approval*) jika pihak terkait (*customer / klien*) belum memberikan umpan balik (*feedback*). 
>
> **Langkah yang disarankan:**
> 1. Unduh dan periksa pratinjau berkas desain yang telah lolos *Review Internal*.
> 2. Bagikan draf desain kepada pihak klien/customer terkait.
> 3. Lakukan klik tombol **`Review User`** hanya setelah mendapatkan konfirmasi persetujuan resmi dari pihak customer.

---

## 5. Standardisasi Terminologi Sistem

> [!TIP]
> **Penyesuaian Istilah (BD → User):** Istilah **User** digunakan karena ke depannya sistem Prodev akan diperluas untuk penggunaan lintas divisi dan tidak terbatas hanya pada transaksi B2B. Penamaan seperti **BD** akan distandardisasi menjadi **User** pada iterasi pembaruan berikutnya.

---

## 6. Ringkasan Checklist Pembaruan

- [x] Pemindahan tombol approval internal ke kolom `Aksi` dengan label `Review Internal`.
- [x] Pemindahan tombol approval pengaju ke kolom `Aksi` dengan label `Review User`.
- [x] Validasi dependensi approval (User approval bergantung pada Prodev Manager approval).
- [x] Penguncian aset berkas desain hingga status kedua belah pihak `Approve`.
- [ ] Penyesuaian label form filter dari `Status BD` menjadi `Status User` pada rilis mendatang.