MASBRO

Monitoring Air Sawi Berbasis Internet of Things dan Otomatisasi
Sistem hidroponik cerdas yang memantau kualitas air (TDS & Suhu) secara real-time dan mengotomatisasi pompa menggunakan pendekatan Hybrid AI (Logika Fuzzy & Sistem Pakar).

Fitur Utama
Edge AI: Keputusan Fuzzy dan Sistem Pakar berjalan langsung di dalam mikrokontroler NodeMCU.
Real-time Monitoring: Data sensor dikirim melalui protokol MQTT dan ditampilkan pada Web Dashboard berbasis React.
Safety Rule: Pompa otomatis dimatikan jika sensor mendeteksi kondisi air kosong atau kering.
Optimasi Web: Antarmuka React telah dioptimasi menggunakan Lazy Loading untuk meningkatkan skor performa Lighthouse.

Teknologi yang Digunakan
Perangkat Keras: NodeMCU ESP8266, Sensor TDS, Sensor DHT22, Modul Relay, Pompa Air DC 5V.
Perangkat Lunak: C++ (Arduino IDE), MQTT (Mosquitto), Node.js (Express), MySQL, React.js.
