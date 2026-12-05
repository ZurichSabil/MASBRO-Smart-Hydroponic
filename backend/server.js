const express = require("express");
const mysql = require("mysql2");
const mqtt = require("mqtt");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3001;

// ==========================================
// 1. MIDDLEWARE
// ==========================================
app.use(cors());
app.use(express.json());

// ==========================================
// 2. KONEKSI KE DATABASE MYSQL (masbro_db)
// ==========================================
const db = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "masbro_db",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Verifikasi koneksi MySQL & buat tabel sensor_data otomatis jika belum ada
db.getConnection((err, connection) => {
  if (err) {
    console.error("❌ Gagal terhubung ke MySQL Database:", err.message);
    console.error("👉 Pastikan XAMPP/MySQL aktif dan database 'masbro_db' sudah dibuat.");
  } else {
    console.log(`✅ Berhasil terhubung ke database MySQL: ${process.env.DB_NAME || "masbro_db"}`);

    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS sensor_data (
        id INT AUTO_INCREMENT PRIMARY KEY,
        suhu FLOAT NOT NULL,
        kelembapan FLOAT NOT NULL,
        tds INT NOT NULL,
        pompa VARCHAR(50) DEFAULT 'OFF',
        waktu TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;

    connection.query(createTableQuery, (tableErr) => {
      connection.release();
      if (tableErr) {
        console.error("❌ Gagal membuat/memeriksa tabel sensor_data:", tableErr.message);
      } else {
        console.log("✅ Tabel 'sensor_data' siap digunakan.");
      }
    });
  }
});

// ==========================================
// 3. KONEKSI KE MQTT BROKER (mqtt://localhost:1883)
// ==========================================
const MQTT_BROKER = process.env.MQTT_BROKER || "mqtt://localhost:1883";
const MQTT_TOPIC = process.env.MQTT_TOPIC || "masbro/sensor";

const client = mqtt.connect(MQTT_BROKER, {
  reconnectPeriod: 5000,
  connectTimeout: 10000,
});

client.on("connect", () => {
  console.log(`✅ Berhasil terhubung ke MQTT Broker: ${MQTT_BROKER}`);
  client.subscribe(MQTT_TOPIC, (err) => {
    if (!err) {
      console.log(`📡 Berhasil subscribe ke topik MQTT: ${MQTT_TOPIC}`);
    } else {
      console.error(`❌ Gagal subscribe ke topik ${MQTT_TOPIC}:`, err.message);
    }
  });
});

client.on("error", (err) => {
  console.error("❌ Error koneksi MQTT Broker:", err.message);
});

client.on("offline", () => {
  console.warn("⚠️ MQTT Broker offline. Mencoba menghubungkan kembali...");
});

// Handler pesan MQTT masuk dari Arduino/NodeMCU
client.on("message", (topic, message) => {
  try {
    // 1. Parsing message.toString() menjadi JSON
    const data = JSON.parse(message.toString());

    // 2. Tampilkan log data yang diterima dari MQTT
    console.log("Data diterima dari MQTT:", data);

    // Ambil nilai sensor (dengan toleransi alias penamaan umum)
    const suhu = parseFloat(data.suhu !== undefined ? data.suhu : data.temperature);
    const kelembapan = parseFloat(
      data.kelembapan !== undefined ? data.kelembapan : data.humidity
    );
    const tds = parseFloat(
      data.tds !== undefined
        ? data.tds
        : data.ppm !== undefined
        ? data.ppm
        : data.adc !== undefined
        ? data.adc
        : 0
    );
    const pompa =
      data.pompa !== undefined
        ? String(data.pompa).toUpperCase()
        : data.status_pompa !== undefined
        ? String(data.status_pompa).toUpperCase()
        : data.pump !== undefined
        ? String(data.pump).toUpperCase()
        : "OFF";

    // 3. Query INSERT persis dengan kolom: suhu, kelembapan, tds, pompa (tanpa water_level)
    const query = `
      INSERT INTO sensor_data (suhu, kelembapan, tds, pompa)
      VALUES (?, ?, ?, ?)
    `;
    const values = [
      isNaN(suhu) ? 0 : suhu,
      isNaN(kelembapan) ? 0 : kelembapan,
      isNaN(tds) ? 0 : tds,
      pompa,
    ];

    // 4. Eksekusi query dengan log sukses atau error
    db.query(query, values, (err, result) => {
      if (err) {
        console.error("Gagal simpan ke DB:", err);
      } else {
        console.log("Data berhasil disimpan ke database!");
      }
    });
  } catch (error) {
    console.error("❌ Gagal parsing JSON dari MQTT:", error.message, "| Pesan mentah:", message.toString());
  }
});

// ==========================================
// 4. REST API ENDPOINTS
// ==========================================

// Endpoint Status Server (Health Check)
app.get("/", (req, res) => {
  res.json({
    project: "MASBRO - Monitoring Air Sawi Berbasis IoT & Otomatisasi",
    status: "Aktif",
    mqtt: {
      broker: MQTT_BROKER,
      topic: MQTT_TOPIC,
    },
    endpoints: {
      latest: "GET /api/sensor/latest",
      history: "GET /api/sensor/history",
      post_manual: "POST /api/sensor",
    },
  });
});

// Endpoint: GET /api/sensor/latest -> Mengambil 1 data sensor terbaru
app.get("/api/sensor/latest", (req, res) => {
  const query = `
    SELECT id, suhu, kelembapan, tds, pompa, pompa AS status_pompa, waktu, waktu AS created_at
    FROM sensor_data
    ORDER BY id DESC
    LIMIT 1
  `;

  db.query(query, (err, results) => {
    if (err) {
      console.error("❌ Error query /api/sensor/latest:", err.message);
      return res.status(500).json({
        success: false,
        error: "Gagal mengambil data terbaru dari database",
        details: err.message,
      });
    }

    if (results.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Belum ada data sensor di database",
        data: null,
      });
    }

    res.json({
      success: true,
      data: results[0],
    });
  });
});

// Endpoint: GET /api/sensor/history -> Mengambil 20 riwayat data terbaru untuk grafik
app.get("/api/sensor/history", (req, res) => {
  const query = `
    SELECT id, suhu, kelembapan, tds, pompa, pompa AS status_pompa, waktu, waktu AS created_at
    FROM (
      SELECT * FROM sensor_data ORDER BY id DESC LIMIT 20
    ) AS sub
    ORDER BY id ASC
  `;

  db.query(query, (err, results) => {
    if (err) {
      console.error("❌ Error query /api/sensor/history:", err.message);
      return res.status(500).json({
        success: false,
        error: "Gagal mengambil riwayat sensor dari database",
        details: err.message,
      });
    }

    res.json({
      success: true,
      count: results.length,
      data: results,
    });
  });
});

// Endpoint Tambahan: POST /api/sensor (Untuk kemudahan pengujian HTTP/Postman tanpa MQTT)
app.post("/api/sensor", (req, res) => {
  const { suhu, kelembapan, tds, pompa, status_pompa } = req.body;

  if (suhu === undefined || kelembapan === undefined) {
    return res.status(400).json({
      success: false,
      message: "Data tidak lengkap: suhu dan kelembapan wajib diisi!",
    });
  }

  const query = `
    INSERT INTO sensor_data (suhu, kelembapan, tds, pompa)
    VALUES (?, ?, ?, ?)
  `;

  const pumpValue =
    pompa !== undefined
      ? String(pompa).toUpperCase()
      : status_pompa !== undefined
      ? String(status_pompa).toUpperCase()
      : "OFF";

  const values = [
    parseFloat(suhu),
    parseFloat(kelembapan),
    parseFloat(tds ?? 0),
    pumpValue,
  ];

  db.query(query, values, (err, result) => {
    if (err) {
      console.error("Gagal simpan ke DB:", err);
      return res.status(500).json({
        success: false,
        error: "Gagal menyimpan data ke database",
        details: err.message,
      });
    }

    console.log("Data berhasil disimpan ke database!");
    res.status(201).json({
      success: true,
      message: "Data sensor berhasil disimpan melalui HTTP",
      data: {
        id: result.insertId,
        suhu: parseFloat(suhu),
        kelembapan: parseFloat(kelembapan),
        tds: parseFloat(tds ?? 0),
        pompa: pumpValue,
      },
    });
  });
});

// ==========================================
// 5. JALANKAN SERVER EXPRESS
// ==========================================
app.listen(PORT, () => {
  console.log(`🚀 Server Backend MASBRO berjalan di http://localhost:${PORT}`);
  console.log(`📡 Menunggu data MQTT pada ${MQTT_BROKER} [Topik: ${MQTT_TOPIC}]`);
});
