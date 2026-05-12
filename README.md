# Realtime Notification Server

Server ini adalah layanan backend berbasis Node.js yang menggunakan Socket.io untuk menyediakan kemampuan komunikasi real-time. Server ini dirancang untuk menerima trigger notifikasi melalui REST API dan meneruskannya ke semua klien yang terhubung secara instan.

## 🚀 Fitur Utama

- **Real-time Communication**: Menggunakan Socket.io untuk koneksi dua arah yang cepat.
- **REST API Trigger**: Endpoint khusus untuk mengirim notifikasi dari aplikasi lain (seperti PHP/Laravel backend).
- **CORS Enabled**: Mendukung permintaan lintas domain sehingga dapat diakses dari berbagai klien web.
- **Lightweight**: Dibangun dengan Express.js untuk performa yang optimal dan struktur kode yang sederhana.

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **WebSocket**: Socket.io
- **Middleware**: CORS

## 📋 Prasyarat

Pastikan Anda telah menginstal:
- [Node.js](https://nodejs.org/) (Versi LTS direkomendasikan)
- NPM (Biasanya terinstal bersama Node.js)

## 🔧 Instalasi

1. Clone repositori ini:
   ```bash
   git clone git@github.com:humamalamin/websocket-nodejs.git
   cd realtime-server
   ```

2. Instal dependensi:
   ```bash
   npm install
   ```

## 🏃 Menjalankan Server

Untuk menjalankan server dalam mode pengembangan:
```bash
node server.js
```
Server akan berjalan di: `http://localhost:3001`

## 📡 Dokumentasi API

### 1. WebSocket Events
- **Connection**: Klien terhubung ke server.
- **Event `notification`**: Dikirim oleh server ke klien ketika ada notifikasi baru.

### 2. HTTP Endpoint
#### Post Notification
Mengirimkan data notifikasi ke semua klien yang terhubung.

- **URL**: `/notify`
- **Method**: `POST`
- **Headers**: `Content-Type: application/json`
- **Body**:
```json
{
  "message": "Pesan notifikasi Anda di sini",
  "type": "success"
}
```

## 💻 Contoh Penggunaan (Client Side)

```javascript
const socket = io("http://localhost:3001");

socket.on("notification", (data) => {
    console.log("Notifikasi Baru:", data.message);
    alert(data.message);
});
```

## 📝 Lisensi
Proyek ini dilisensikan di bawah [ISC License](LICENSE).
