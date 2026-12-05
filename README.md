<<<<<<< HEAD
# React Admin Dashboard

Build a COMPLETE React Admin Dashboard App | React, Material UI, Data Grid, Light & Dark Mode

Video: https://www.youtube.com/watch?v=wYpCWwD1oz0

For all related questions and discussions about this project, check out the discord: https://discord.gg/2FfPeEk2mX
=======
#  MASBRO (Monitoring Air Sawi Berbasis Internet of Things dan Otomatisasi)

Proyek ini merupakan sistem monitoring dan otomatisasi hidroponik berbasis IoT yang dirancang untuk tanaman sawi. Sistem ini menggunakan pendekatan **Hybrid AI (Logika Fuzzy & Sistem Pakar)** untuk mengontrol nutrisi air secara presisi dan aman. Data sensor dikirim secara *real-time* menggunakan protokol MQTT dan divisualisasikan pada Web Dashboard berbasis React.

##  Fitur Utama
*   **Edge AI:** Keputusan Logika Fuzzy dan Sistem Pakar dieksekusi langsung di mikrokontroler (NodeMCU), bukan di server.
*   **Monitoring Real-time:** Data TDS (Nutrisi) dan Suhu dikirim via MQTT dan ditampilkan di Web Dashboard tanpa perlu refresh.
*   **Keamanan Aktuator:** Dilengkapi *Safety Rule* mutlak untuk mematikan pompa jika sensor mendeteksi anomali (air kosong).
*   **Optimasi Web:** Frontend React dioptimasi menggunakan *Lazy Loading* dan pembersihan *bundle* untuk performa Lighthouse yang lebih baik.

##  Teknologi yang Digunakan
**Perangkat Keras (Hardware):**
*   NodeMCU ESP8266
*   Sensor TDS (Total Dissolved Solids)
*   Sensor DHT22 (Suhu & Kelembapan)
*   Modul Relay 1 Channel & Pompa Air DC 5V

**Perangkat Lunak (Software):**
*   **Alat:** C++ (Arduino IDE) - *Logika Fuzzy & Sistem Pakar*
*   **Komunikasi:** MQTT (Mosquitto Broker)
*   **Backend:** Node.js, Express.js
*   **Database:** MySQL (XAMPP)
*   **Frontend:** React.js, Material UI, Nivo Charts

##  Cara Menjalankan Proyek

### 1. Persiapan Database
*   Nyalakan XAMPP (Apache & MySQL).
*   Buat database baru bernama `masbro_db`.
*   Import struktur tabel dari file `backend/README.md` (atau buat tabel `sensor_data` dengan kolom: `id`, `suhu`, `kelembapan`, `tds`, `pompa`, `waktu`).

### 2. Menjalankan Backend (Node.js)
```bash
cd backend
npm install
# Sesuaikan konfigurasi di file .env
npm start
>>>>>>> 9d19d8c3426081913b3dee56a2b14fd4db7e2b9e
