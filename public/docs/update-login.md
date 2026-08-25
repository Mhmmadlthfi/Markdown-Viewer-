# Pembaruan Alur Autentikasi & Keamanan

Dokumentasi transisi sistem autentikasi pengguna dari mekanisme session berbasis cookie tradisional menuju sistem **JWT Stateless Token** dengan pengamanan *Refresh Token Rotation*.

---

## Latar Belakang Perubahan

Sistem sebelumnya rentan terhadap limitasi skala horisontal pada beberapa instance server backend. Dengan penerapan token JWT dan Redis token whitelist, proses validasi user dapat berjalan secara terdistribusi.

> [!IMPORTANT]
> Token lama yang diterbitkan sebelum tanggal 20 Agustus 2026 akan kedaluwarsa secara otomatis. User akan diminta login kembali saat membuka aplikasi.

---

## Alur Autentikasi Baru

1. Klien mengirim kredensial login (Email & Password) ke `/api/v2/auth/login`.
2. Server memvalidasi kredensial dan menerbitkan sepasang token:
   - **Access Token**: Masa aktif 15 menit (disimpan di memory / state klien).
   - **Refresh Token**: Masa aktif 7 hari (disimpan di `HttpOnly, Secure, SameSite=Strict` cookie).
3. Ketika Access Token kedaluwarsa, klien memanggil `/api/v2/auth/refresh` untuk memperoleh Access Token baru.

```bash
# Contoh request login melalui cURL
curl -X POST https://api.example.com/v2/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"SecretPassword123!"}'
```

---

## Contoh Handler Verifikasi Token

Contoh implementasi middleware otentikasi di Node.js / Express:

```javascript
import jwt from 'jsonwebtoken';

export function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, process.env.JWT_ACCESS_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
}
```

---

## Checklist Penerapan Tim

- [x] Konfigurasi variabel `JWT_ACCESS_SECRET` dan `JWT_REFRESH_SECRET` di `.env`
- [x] Implementasi endpoint rotasi token
- [x] Sinkronisasi blacklist token ke Redis cluster
- [ ] Pengujian automated penetration testing
- [ ] Distribusi dokumentasi ke tim mobile developer
