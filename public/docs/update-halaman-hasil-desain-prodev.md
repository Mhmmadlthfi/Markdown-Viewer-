# Update Tampilan Halaman Hasil Desain — Prodev

Pembaruan alur sistem dan tata letak tombol aksi pada halaman **Hasil Desain Prodev**:

![Halaman Hasil Desain](./images/update-halaman-hasil-desain-prodev/foto1.PNG)
*Gambar: Halaman Hasil Desain*

---

## 1. Tombol Approval Internal Prodev (Review Internal)

Tombol approval dari sisi **Internal Prodev (Manager Prodev)** dipindahkan dari kolom `Status Prodev` ke kolom `Aksi` dengan label **`Review Internal`**. Perubahan ini bertujuan agar kolom `Status Prodev` murni hanya menampilkan status pengajuan.

---

## 2. Tombol Approval Pengaju Desain (Review User)

Tombol approval dari sisi **User / Pengaju Desain** dipindahkan ke kolom `Aksi` dengan label **`Review User`**.

> [!IMPORTANT]
> - Tombol **`Review User`** hanya akan muncul setelah pihak **Internal Prodev (Manager)** melakukan approval terlebih dahulu.
> - User tidak dapat melakukan approval jika data desain belum disetujui oleh Prodev Manager.

---

## 3. Prosedur Penting & Akses Berkas Desain

### 🔒 Akses Berkas / Gambar Desain
Berkas atau gambar desain pada tabel hanya akan terbuka jika status **Prodev** dan status **BD / User** keduanya sudah berstatus **`Approve`**.

### ⚠️ Prosedur Approval untuk Pengaju Desain (User)
> [!WARNING]
> Jangan langsung melakukan submit approval jika pihak terkait (*customer / klien*) belum memberikan persetujuan.
> 
> **Langkah yang benar:**
> 1. Klik tombol **`Review User`** untuk membuka modal approval.
> 2. Unduh (*download*) berkas desain di dalam modal tersebut tanpa melakukan submit approval.
> 3. Bagikan berkas desain kepada pihak terkait (*customer*).
> 4. Setelah mendapatkan konfirmasi persetujuan dari customer, buka kembali modal dan lakukan **Submit Approval**.

---

> [!NOTE]
> **Catatan Terminologi:** Istilah **User** digunakan karena ke depannya sistem Prodev akan digunakan secara general (tidak terbatas hanya untuk B2B). Penamaan seperti **BD** akan diperbarui menjadi **User** pada pembaruan berikutnya.