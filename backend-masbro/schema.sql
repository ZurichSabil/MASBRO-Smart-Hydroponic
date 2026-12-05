-- Skrip Database Masbro IoT
CREATE DATABASE IF NOT EXISTS masbro_db;
USE masbro_db;

CREATE TABLE IF NOT EXISTS sensor_data (
  id INT AUTO_INCREMENT PRIMARY KEY,
  suhu FLOAT NOT NULL,
  kelembapan FLOAT NOT NULL,
  tds FLOAT NOT NULL,
  water_level FLOAT NOT NULL,
  status_pompa VARCHAR(50) DEFAULT 'OFF',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

