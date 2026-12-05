# Backend IoT MASBRO

Backend service berbasis **Node.js**, **Express**, **MQTT**, dan **MySQL** untuk sistem **MASBRO (Monitoring Air Sawi Berbasis Internet of Things dan Otomatisasi)**.

Service ini bertugas:
1. Menangkap data sensor yang dikirimkan mikrokontroler (Arduino / ESP32 / ESP8266) melalui **MQTT Broker lokal**.
2. Menyimpan data pembacaan sensor ke database **MySQL** (`masbro_db`).
3. Menyediakan **REST API** (`/api/sensor/latest` dan `/api/sensor/history`) untuk ditampilkan di dashboard React secara real-time.

---

## 🛠️ Prasyarat Sistem

Pastikan aplikasi pendukung berikut telah terpasang dan berjalan:
1. **Node.js** (versi 16 atau lebih baru)
2. **MySQL Server** (melalui XAMPP / WAMP / MySQL Standalone)
3. **MQTT Broker** (misalnya **Mosquitto** berjalan di `localhost:1883`)

---

## 🚀 Langkah Instalasi & Menjalankan Server

### 1. Masuk ke Direktori Backend
Buka terminal dan arahkan ke folder `backend`:
```bash
cd backend
```

### 2. Instalasi Dependensi
Jalankan perintah berikut untuk mengunduh semua library yang dibutuhkan (`express`, `mysql2`, `mqtt`, `cors`, `dotenv`):
```bash
npm install
```

### 3. Konfigurasi Database & Environment
Buka atau sesuaikan file `.env` di dalam folder `backend`:
```env
PORT=3001
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=masbro_db
MQTT_BROKER=mqtt://localhost:1883
MQTT_TOPIC=masbro/sensor
```

> **Catatan**: Pastikan Anda telah membuat database bernama `masbro_db` di phpMyAdmin / MySQL Workbench:
> ```sql
> CREATE DATABASE masbro_db;
> ```
> *Tabel `sensor_data` akan otomatis dibuat oleh server saat pertama kali dijalankan.*

### 4. Jalankan Server
Jalankan server backend:
```bash
npm start
```
Server akan aktif di:
- **REST API**: `http://localhost:3001`
- **MQTT Listener**: `mqtt://localhost:1883` pada topik `masbro/sensor`

---

## 📡 Format Data MQTT dari Arduino

Kirimkan pesan bertipe JSON ke topik **`masbro/sensor`** dengan format:

```json
{
  "suhu": 28.5,
  "kelembapan": 75.0,
  "tds": 594,
  "water_level": 85,
  "status_pompa": "ON"
}
```

---

## 🌐 Daftar Endpoint REST API

| Method | Endpoint | Deskripsi |
|---|---|---|
| `GET` | `/` | Status server dan informasi topik MQTT |
| `GET` | `/api/sensor/latest` | Mengambil 1 data sensor paling baru (untuk kotak statistik) |
| `GET` | `/api/sensor/history` | Mengambil 20 data riwayat sensor terakhir (untuk grafik garis) |
| `POST` | `/api/sensor` | Menambah data secara manual lewat HTTP/Postman (untuk uji coba) |

---

## 🧪 Contoh Pengujian Cepat

### Mengirim Data Uji via MQTT (Mosquitto CLI):
```bash
mosquitto_pub -h localhost -t "masbro/sensor" -m "{\"suhu\":28.5,\"kelembapan\":75,\"tds\":594,\"water_level\":85,\"status_pompa\":\"ON\"}"
```

### Menguji API via Browser / cURL:
```bash
curl http://localhost:3001/api/sensor/latest
```

