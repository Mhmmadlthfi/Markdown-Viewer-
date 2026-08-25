# Update Dashboard & Real-time Metrics

Pembaruan antarmuka analitik versi **v2.4.0** membawa tampilan visual yang lebih intuitif, metrik latency sistem secara instan, dan visualisasi distribusi beban server.

---

## Gambaran Tampilan Baru

Antarmuka dasbor telah didesain ulang agar memudahkan tim operasional dalam memantau kesehatan server secara *real-time*.

### Preview Lokal
Berikut adalah pratinjau layout dasbor yang disimpan secara lokal:

![System Analytics Dashboard](./images/dashboard.svg)

### Preview External Image Asset
Renderer ini juga mendukung asset gambar eksternal langsung melalui URL CDN / Object Storage publik tanpa perlu mendownload gambar ke dalam repository:

![External Cloud Architecture Graphic](https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80)

---

## Fitur Utama Dasbor

1. **Statistik Real-time**: Pembacaan stream data throughput per detik melalui SSE (Server-Sent Events).
2. **Alert Trigger Cepat**: Indikator warna status server saat latency melampaui ambang batas 150ms.
3. **Filter Rentang Waktu**: Pemilihan interval 1 jam, 24 jam, 7 hari, dan 30 hari secara instan.

> [!TIP]
> Anda dapat menggunakan tombol pintasan keyboard `Cmd + K` atau `Ctrl + K` pada dashboard untuk mencari endpoint API secara instan.

---

## Konfigurasi Endpoint Metrik

Untuk mengaktifkan stream analitik pada client frontend, pasang konfigurasi berikut:

```javascript
import { MetricsSubscriber } from '@system/metrics';

const subscriber = new MetricsSubscriber({
  host: 'https://stream.example.com',
  channel: 'cluster-asia-southeast',
  reconnectInterval: 3000
});

subscriber.on('data', (metric) => {
  console.log(`[${metric.timestamp}] CPU: ${metric.cpuUsage}% | Latency: ${metric.latency}ms`);
});

subscriber.connect();
```

---

## Tabel Ambang Batas Alert

| Metrik | Normal | Peringatan (Warning) | Kritis (Critical) |
| :--- | :--- | :--- | :--- |
| **API Latency** | < 50 ms | 50 - 150 ms | > 150 ms |
| **CPU Usage** | < 60% | 60% - 85% | > 85% |
| **Memory Buffer** | < 70% | 70% - 90% | > 90% |
| **Database Pool** | < 65% | 65% - 80% | > 80% |

---

## Panduan Migrasi

> [!WARNING]
> Pastikan port websocket/SSE `8080` atau reverse proxy Nginx telah mengaktifkan `proxy_set_header Upgrade $http_upgrade;`.
