# Integrasi Gateway Pembayaran & Webhook

Panduan integrasi saluran pembayaran otomatis (Virtual Account, QRIS Dinamis, dan E-Wallet) serta validasi keamanan webhook notifikasi transaksi.

---

## Ringkasan Integrasi

Sistem pembayaran v2.2.0 menambahkan dukungan multi-provider dengan mekanisme *fallback routing* otomatis saat salah satu provider mengalami *downtime*.

> [!NOTE]
> Semua nilai transaksi dikirimkan dalam satuan mata uang terkecil (Rupiah utuh tanpa desimal).

---

## Saluran Pembayaran yang Didukung

| Saluran Pembayaran | Kode Saluran | Batas Transaksi | Waktu Konfirmasi |
| :--- | :--- | :--- | :--- |
| **QRIS Dinamis** | `QRIS_NATIVE` | Rp 1.000 - Rp 10.000.000 | Instan (< 3 detik) |
| **BCA Virtual Account** | `VA_BCA` | Rp 10.000 - Rp 100.000.000 | Real-time |
| **Mandiri Virtual Account**| `VA_MANDIRI` | Rp 10.000 - Rp 100.000.000 | Real-time |
| **GoPay / ShopeePay** | `EWALLET_DIRECT` | Rp 5.000 - Rp 20.000.000 | Instan |

---

## Validasi Keamanan Signature Webhook

Setiap webhook notifikasi yang dikirimkan oleh payment provider disertai header `X-Callback-Signature`. Anda **wajib** memverifikasi tanda tangan kriptografi HMAC-SHA256 untuk mencegah serangan *replay* atau manipulasi data.

Contoh verifikasi webhook di backend Python:

```python
import hmac
import hashlib
import json

def verify_webhook_signature(payload_body: str, received_signature: str, secret_key: str) -> bool:
    expected_signature = hmac.new(
        key=secret_key.encode('utf-8'),
        msg=payload_body.encode('utf-8'),
        digestmod=hashlib.sha256
    ).hexdigest()
    
    return hmac.compare_digest(expected_signature, received_signature)
```

Contoh di PHP:

```php
<?php

function verifyPaymentWebhook(string $rawPayload, string $receivedSignature, string $secretKey): bool 
{
    $computedSignature = hash_hmac('sha256', $rawPayload, $secretKey);
    return hash_equals($computedSignature, $receivedSignature);
}
```

---

## Langkah Penanganan Error Webhook

> [!CAUTION]
> Jangan pernah mengubah status pesanan menjadi `PAID` apabila hasil verifikasi signature tidak valid atau nominal tidak sesuai database.
