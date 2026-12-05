const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Konfigurasi koneksi MySQL Database Pool
const db = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "masbro_db",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Tes koneksi database & buat tabel sensor_data secara otomatis jika belum ada
db.getConnection((err, connection) => {
  if (err) {
    console.error("❌ Gagal terhubung ke MySQL Database:", err.message);
    console.error("👉 Pastikan XAMPP/MySQL aktif dan database 'masbro_db' sudah dibuat.");
  } else {
    console.log("✅ Berhasil terhubung ke database MySQL:", process.env.DB_NAME || "masbro_db");

    // Otomatis membuat tabel sensor_data jika belum dibuat
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS sensor_data (
        id INT AUTO_INCREMENT PRIMARY KEY,
        suhu FLOAT NOT NULL,
        kelembapan FLOAT NOT NULL,
        tds FLOAT NOT NULL,
        water_level FLOAT NOT NULL,
        status_pompa VARCHAR(50) DEFAULT 'OFF',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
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

// Health check / Root Endpoint
app.get("/", (req, res) => {
  res.json({
    message: "Backend API IoT Masbro aktif!",
    endpoints: {
      post_sensor: "POST /api/sensor",
      get_latest: "GET /api/sensor/latest",
      get_history: "GET /api/sensor/history",
    },
  });
});

// 1. POST /api/sensor -> Menerima data JSON dari NodeMCU
app.post("/api/sensor", (req, res) => {
  const { suhu, kelembapan, tds, water_level, status_pompa } = req.body;

  // Validasi input data minimal
  if (suhu === undefined || kelembapan === undefined) {
    return res.status(400).json({
      success: false,
      message: "Data sensor tidak lengkap (suhu dan kelembapan wajib disertakan)!",
    });
  }

  const query = `
    INSERT INTO sensor_data (suhu, kelembapan, tds, water_level, status_pompa)
    VALUES (?, ?, ?, ?, ?)
  `;

  const values = [
    parseFloat(suhu),
    parseFloat(kelembapan),
    parseFloat(tds ?? 0),
    parseFloat(water_level ?? 0),
    status_pompa ? String(status_pompa) : "OFF",
  ];

  db.query(query, values, (err, result) => {
    if (err) {
      console.error("❌ Error query insert sensor_data:", err.message);
      return res.status(500).json({
        success: false,
        error: "Gagal menyimpan data ke database",
        details: err.message,
      });
    }

    res.status(201).json({
      success: true,
      message: "Data sensor berhasil disimpan ke database",
      data: {
        id: result.insertId,
        suhu: parseFloat(suhu),
        kelembapan: parseFloat(kelembapan),
        tds: parseFloat(tds ?? 0),
        water_level: parseFloat(water_level ?? 0),
        status_pompa: status_pompa || "OFF",
      },
    });
  });
});

// 2. GET /api/sensor/latest -> Mengambil 1 data sensor terbaru
app.get("/api/sensor/latest", (req, res) => {
  const query = `SELECT * FROM sensor_data ORDER BY id DESC LIMIT 1`;

  db.query(query, (err, results) => {
    if (err) {
      console.error("❌ Error query sensor latest:", err.message);
      return res.status(500).json({
        success: false,
        error: "Gagal mengambil data terbaru",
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

// 3. GET /api/sensor/history -> Mengambil 20 data terakhir (diurutkan dari terlama ke terbaru)
app.get("/api/sensor/history", (req, res) => {
  // Mengambil 20 data terbaru lalu mengurutkannya secara ASC agar grafik rapi
  const query = `
    SELECT * FROM (
      SELECT * FROM sensor_data ORDER BY id DESC LIMIT 20
    ) AS sub
    ORDER BY id ASC
  `;

  db.query(query, (err, results) => {
    if (err) {
      console.error("❌ Error query sensor history:", err.message);
      return res.status(500).json({
        success: false,
        error: "Gagal mengambil riwayat sensor",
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

// Jalankan Server di Port 3001
app.listen(PORT, () => {
  console.log(`🚀 Server Backend Masbro berjalan di http://localhost:${PORT}`);
});

