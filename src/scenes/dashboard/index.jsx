import { useState, useEffect, useMemo, lazy, Suspense } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Card,
  CardContent,
  Typography,
  useTheme,
  Grid,
  Chip,
  Button,
  ButtonGroup,
  CircularProgress,
} from "@mui/material";
import axios from "axios";
import { tokens } from "../../theme";
import Header from "../../components/Header";
import StatBox from "../../components/StatBox";
import ThermostatIcon from "@mui/icons-material/Thermostat";
import SensorsIcon from "@mui/icons-material/Sensors";
import PowerSettingsNewIcon from "@mui/icons-material/PowerSettingsNew";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";

const LineChart = lazy(() => import("../../components/LineChart"));

const Dashboard = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const isDark = theme.palette.mode === "dark";

  // State sensor & koneksi
  const [sensorData, setSensorData] = useState(null);
  const [historyData, setHistoryData] = useState([]);
  const [isConnected, setIsConnected] = useState(false);
  const [activeChartMetric, setActiveChartMetric] = useState("all"); // 'all', 'tds', 'suhu'

  // Card style preset: Modern, subtle shadow, rounded corners dengan transisi halus
  const baseCardStyle = {
    backgroundColor: colors.primary[400],
    borderRadius: "14px",
    boxShadow: isDark
      ? "0 4px 20px 0 rgba(0, 0, 0, 0.35)"
      : "0 2px 14px 0 rgba(15, 23, 42, 0.06)",
    border: `1px solid ${
      isDark ? "rgba(255, 255, 255, 0.06)" : "rgba(15, 23, 42, 0.08)"
    }`,
    transition: "all 0.3s ease",
  };

  // 1. Gaya Kartu Statistik (StatBox) dengan efek hover terangkat, bayangan berpendar, & ikon membesar
  const statCardStyle = {
    ...baseCardStyle,
    cursor: "pointer",
    "&:hover": {
      transform: "translateY(-5px)",
      boxShadow: isDark
        ? "0 14px 30px rgba(0, 0, 0, 0.5), 0 0 20px rgba(59, 130, 246, 0.25)"
        : "0 12px 24px rgba(15, 23, 42, 0.12), 0 0 16px rgba(59, 130, 246, 0.2)",
      borderColor: colors.blueAccent[400],
      "& .stat-icon": {
        transform: "scale(1.18)",
      },
    },
  };

  // Ambil data dari backend masbro secara berkala (fallback ke contoh jika belum ada koneksi)
  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      try {
        const latestRes = await axios.get(
          "http://localhost:3001/api/sensor/latest",
          { timeout: 2000 }
        );
        if (latestRes.data && latestRes.data.data && isMounted) {
          setSensorData(latestRes.data.data);
          setIsConnected(true);
        }
      } catch (err) {
        if (isMounted) setIsConnected(false);
      }

      try {
        const historyRes = await axios.get(
          "http://localhost:3001/api/sensor/history",
          { timeout: 2000 }
        );
        if (
          historyRes.data &&
          Array.isArray(historyRes.data.data) &&
          historyRes.data.data.length > 0 &&
          isMounted
        ) {
          setHistoryData(historyRes.data.data);
        }
      } catch (err) {
        // Fallback data grafik placeholder jika offline
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 5000);

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  // Nilai pembacaan (menggunakan live data jika ada, atau nilai contoh sesuai instruksi)
  const suhuDisplay = sensorData?.suhu
    ? `${Number(sensorData.suhu).toFixed(0)}°C`
    : "28°C";
  const kelembapanDisplay = sensorData?.kelembapan
    ? `${Number(sensorData.kelembapan).toFixed(0)}%`
    : "75%";
  const suhuKelembapanTitle = `${suhuDisplay} / ${kelembapanDisplay}`;

  const tdsDisplay = sensorData?.tds ? `${sensorData.tds}` : "594";

  const rawPumpStatus = sensorData?.status_pompa
    ? String(sensorData.status_pompa).toUpperCase()
    : "ON";
  const isPumpActive =
    rawPumpStatus === "ON" ||
    rawPumpStatus === "MENYALA" ||
    rawPumpStatus === "1" ||
    rawPumpStatus === "TRUE";
  const pumpStatusText = isPumpActive ? "MENYALA" : "MATI";

  // Data Seri Grafik Garis (LineChart) untuk Tren TDS dan Suhu
  const chartData = useMemo(() => {
    if (historyData && historyData.length > 0) {
      const seenLabels = {};
      const points = historyData.map((item, idx) => {
        let label = `#${item.id || idx + 1}`;
        const rawTime = item.waktu || item.created_at;
        if (rawTime) {
          const d = new Date(rawTime);
          if (!isNaN(d.getTime())) {
            label = d.toLocaleTimeString("id-ID", {
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
            });
          }
        }
        if (seenLabels[label]) {
          seenLabels[label] += 1;
          label = `${label} (${seenLabels[label]})`;
        } else {
          seenLabels[label] = 1;
        }

        return {
          x: label,
          tds: Number(item.tds) || 594,
          suhu: Number(item.suhu) || 28,
        };
      });

      const series = [];
      if (activeChartMetric === "all" || activeChartMetric === "tds") {
        series.push({
          id: "Nutrisi (TDS)",
          color: colors.blueAccent[400] || "#3b82f6",
          data: points.map((p) => ({ x: p.x, y: p.tds })),
        });
      }
      if (activeChartMetric === "all" || activeChartMetric === "suhu") {
        series.push({
          id: "Suhu Air (°C)",
          color: colors.redAccent[400] || "#f43f5e",
          data: points.map((p) => ({ x: p.x, y: p.suhu })),
        });
      }
      return series;
    }

    // Placeholder Data Tren TDS & Suhu
    const placeholderPoints = [
      { x: "08:00", tds: 580, suhu: 26.5 },
      { x: "09:00", tds: 586, suhu: 27.2 },
      { x: "10:00", tds: 594, suhu: 28.0 },
      { x: "11:00", tds: 590, suhu: 28.4 },
      { x: "12:00", tds: 602, suhu: 28.8 },
      { x: "13:00", tds: 598, suhu: 28.2 },
      { x: "14:00", tds: 594, suhu: 28.0 },
    ];

    const series = [];
    if (activeChartMetric === "all" || activeChartMetric === "tds") {
      series.push({
        id: "Nutrisi (TDS)",
        color: colors.blueAccent[400] || "#3b82f6",
        data: placeholderPoints.map((p) => ({ x: p.x, y: p.tds })),
      });
    }
    if (activeChartMetric === "all" || activeChartMetric === "suhu") {
      series.push({
        id: "Suhu Air (°C)",
        color: colors.redAccent[400] || "#f43f5e",
        data: placeholderPoints.map((p) => ({ x: p.x, y: p.suhu })),
      });
    }
    return series;
  }, [historyData, activeChartMetric, colors]);

  return (
    <Box m={{ xs: "16px", sm: "24px" }}>
      {/* HEADER DASHBOARD */}
      <Box
        display="flex"
        flexDirection={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", sm: "center" }}
        gap="12px"
        mb="24px"
      >
        <Header
          title="DASHBOARD MASBRO"
          subtitle="Monitoring Air Sawi Berbasis Internet of Things dan Otomatisasi"
        />

        <Box display="flex" gap="10px" alignItems="center" flexWrap="wrap">
          <Chip
            label={isConnected ? "● Sensor IoT Terhubung" : "○ Mode Simulasi"}
            size="medium"
            sx={{
              backgroundColor: isConnected
                ? "rgba(16, 185, 129, 0.15)"
                : "rgba(59, 130, 246, 0.15)",
              color: isConnected
                ? colors.greenAccent[400]
                : colors.blueAccent[400],
              fontWeight: 600,
              fontSize: "13px",
              border: `1px solid ${
                isConnected
                  ? "rgba(16, 185, 129, 0.3)"
                  : "rgba(59, 130, 246, 0.3)"
              }`,
              borderRadius: "8px",
              px: 1,
              transition: "all 0.3s ease",
            }}
          />
        </Box>
      </Box>

      {/* 1. KOTAK STATISTIK (STATBOX) DENGAN EFEK HOVER TERANGKAT & IKON MEMBESAR */}
      <Grid container spacing={2.5} mb="24px">
        {/* KARTU 1: SUHU & KELEMBAPAN */}
        <Grid item xs={12} sm={6} md={4}>
          <Card
            sx={{
              ...statCardStyle,
              height: "100%",
              display: "flex",
              alignItems: "center",
            }}
          >
            <CardContent sx={{ width: "100%", p: "20px !important" }}>
              <StatBox
                title={suhuKelembapanTitle}
                subtitle="Suhu & Kelembapan"
                progress="0.75"
                increase="Kondisi Ideal"
                icon={
                  <ThermostatIcon
                    sx={{ color: colors.blueAccent[500], fontSize: "32px" }}
                  />
                }
              />
            </CardContent>
          </Card>
        </Grid>

        {/* KARTU 2: KADAR NUTRISI (TDS) */}
        <Grid item xs={12} sm={6} md={4}>
          <Card
            sx={{
              ...statCardStyle,
              height: "100%",
              display: "flex",
              alignItems: "center",
            }}
          >
            <CardContent sx={{ width: "100%", p: "20px !important" }}>
              <StatBox
                title={`${tdsDisplay} ADC`}
                subtitle="Kadar Nutrisi (TDS)"
                progress="0.60"
                increase="Target: 500 - 800 ADC"
                icon={
                  <SensorsIcon
                    sx={{ color: colors.blueAccent[500], fontSize: "32px" }}
                  />
                }
              />
            </CardContent>
          </Card>
        </Grid>

        {/* KARTU 3: STATUS POMPA (MENYALA / MATI) DENGAN INDIKATOR WARNA HIJAU/MERAH */}
        <Grid item xs={12} sm={12} md={4}>
          <Card
            sx={{
              ...statCardStyle,
              height: "100%",
              display: "flex",
              alignItems: "center",
              border: isPumpActive
                ? `1px solid rgba(16, 185, 129, 0.35)`
                : `1px solid rgba(244, 63, 94, 0.35)`,
              "&:hover": {
                ...statCardStyle["&:hover"],
                borderColor: isPumpActive
                  ? colors.greenAccent[400]
                  : colors.redAccent[500],
                boxShadow: isPumpActive
                  ? isDark
                    ? "0 14px 30px rgba(0, 0, 0, 0.5), 0 0 22px rgba(16, 185, 129, 0.3)"
                    : "0 12px 24px rgba(15, 23, 42, 0.12), 0 0 18px rgba(16, 185, 129, 0.25)"
                  : isDark
                  ? "0 14px 30px rgba(0, 0, 0, 0.5), 0 0 22px rgba(244, 63, 94, 0.3)"
                  : "0 12px 24px rgba(15, 23, 42, 0.12), 0 0 18px rgba(244, 63, 94, 0.25)",
              },
            }}
          >
            <CardContent sx={{ width: "100%", p: "20px !important" }}>
              <StatBox
                title={pumpStatusText}
                subtitle="Status Pompa Sirkulasi"
                titleColor={
                  isPumpActive
                    ? colors.greenAccent[400]
                    : colors.redAccent[500]
                }
                increase={isPumpActive ? "Otomatisasi Aktif" : "Pompa Non-Aktif"}
                increaseColor={
                  isPumpActive
                    ? colors.greenAccent[500]
                    : colors.redAccent[500]
                }
                icon={
                  <PowerSettingsNewIcon
                    sx={{
                      color: isPumpActive
                        ? colors.greenAccent[400]
                        : colors.redAccent[500],
                      fontSize: "32px",
                    }}
                  />
                }
              />
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* CARD BESAR: GRAFIK GARIS (LINECHART) DENGAN TOMBOL FILTER INTERAKTIF */}
      <Card sx={{ ...baseCardStyle, p: { xs: "16px", sm: "24px" }, mb: "24px" }}>
        <Box
          display="flex"
          flexDirection={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", sm: "center" }}
          mb="16px"
          gap="12px"
        >
          <Box>
            <Typography
              variant="h5"
              fontWeight="600"
              color={colors.grey[100]}
              sx={{ fontSize: { xs: "16px", sm: "18px" } }}
            >
              Tren Nutrisi & Suhu Air
            </Typography>
            <Typography variant="body2" color={colors.grey[400]} mt="4px">
              Monitoring tren kadar nutrisi TDS (ADC) dan suhu air hidroponik secara real-time
            </Typography>
          </Box>

          {/* 3. TOMBOL FILTER GRAFIK DENGAN EFEK HOVER & EFEK TEKAN (SCALE DOWN) */}
          <ButtonGroup
            size="small"
            variant="outlined"
            sx={{
              "& .MuiButton-root": {
                color: colors.grey[200],
                borderColor: isDark
                  ? "rgba(255, 255, 255, 0.15)"
                  : "rgba(0, 0, 0, 0.15)",
                textTransform: "none",
                fontSize: "12px",
                fontWeight: 500,
                px: 2,
                py: 0.8,
                transition: "all 0.3s ease", // Transisi warna halus
                "&:hover": {
                  backgroundColor: "rgba(59, 130, 246, 0.15)",
                  borderColor: colors.blueAccent[400],
                  color: colors.blueAccent[300],
                },
                "&:active": {
                  transform: "scale(0.92)", // Efek 'tekan' saat diklik
                },
                "&.active": {
                  backgroundColor: colors.blueAccent[700],
                  color: "#ffffff",
                  borderColor: colors.blueAccent[500],
                  boxShadow: "0 2px 8px rgba(59, 130, 246, 0.35)",
                  "&:hover": {
                    backgroundColor: colors.blueAccent[600],
                    borderColor: colors.blueAccent[400],
                  },
                },
              },
            }}
          >
            {[
              { key: "all", label: "Keduanya" },
              { key: "tds", label: "Nutrisi (TDS)" },
              { key: "suhu", label: "Suhu Air" },
            ].map((tab) => (
              <Button
                key={tab.key}
                className={activeChartMetric === tab.key ? "active" : ""}
                onClick={() => setActiveChartMetric(tab.key)}
              >
                {tab.label}
              </Button>
            ))}
          </ButtonGroup>
        </Box>

        {/* 4. CONTAINER GRAFIK LINECHART */}
        <Box height={{ xs: "320px", sm: "420px" }}>
          <Suspense
            fallback={
              <Box
                display="flex"
                flexDirection="column"
                justifyContent="center"
                alignItems="center"
                height="100%"
                gap="12px"
              >
                <CircularProgress size={32} sx={{ color: colors.blueAccent[400] }} />
                <Typography variant="body2" color={colors.grey[300]}>
                  Memuat grafik...
                </Typography>
              </Box>
            }
          >
            <LineChart data={chartData} isDashboard={true} />
          </Suspense>
        </Box>
      </Card>

      {/* 2. KARTU TEKS "TENTANG MASBRO" DENGAN HOVER PERUBAHAN BORDER BIRU TERANG */}
      <Card
        onClick={() => navigate("/tentang")}
        sx={{
          ...baseCardStyle,
          p: { xs: "20px", sm: "24px" },
          cursor: "pointer",
          border: `1.5px solid ${
            isDark ? "rgba(255, 255, 255, 0.08)" : "rgba(15, 23, 42, 0.1)"
          }`,
          "&:hover": {
            borderColor: `${colors.blueAccent[400]} !important`, // Perubahan warna border tipis menjadi biru terang
            boxShadow: isDark
              ? "0 8px 24px rgba(0, 0, 0, 0.45), 0 0 16px rgba(96, 165, 250, 0.2)"
              : "0 6px 20px rgba(15, 23, 42, 0.08), 0 0 14px rgba(59, 130, 246, 0.18)",
            transform: "translateY(-2px)",
          },
        }}
      >
        <Box display="flex" justifyContent="space-between" alignItems="center" mb="12px" flexWrap="wrap" gap="8px">
          <Box display="flex" alignItems="center" gap="10px">
            <InfoOutlinedIcon sx={{ color: colors.blueAccent[400], fontSize: "24px" }} />
            <Typography
              variant="h5"
              fontWeight="bold"
              color={colors.grey[100]}
              sx={{ fontSize: { xs: "16px", sm: "18px" } }}
            >
              Tentang MASBRO
            </Typography>
          </Box>
          <Chip
            label="Buka Alur Kerja Flowchart →"
            size="small"
            sx={{
              backgroundColor: "rgba(59, 130, 246, 0.15)",
              color: colors.blueAccent[400],
              fontWeight: 600,
              fontSize: "11px",
              cursor: "pointer",
              border: `1px solid ${colors.blueAccent[500]}`,
            }}
          />
        </Box>
        <Typography
          variant="body1"
          color={colors.grey[300]}
          sx={{ lineHeight: 1.7, fontSize: { xs: "13px", sm: "14px" } }}
        >
          <strong>MASBRO (Monitoring Air Sawi Berbasis Internet of Things dan Otomatisasi)</strong> adalah
          sistem cerdas yang dirancang untuk memantau kualitas air larutan nutrisi secara real-time pada budidaya
          tanaman sawi hidroponik. Sistem mengukur parameter vital seperti konsentrasi hara melalui pembacaan nilai <strong>ADC TDS</strong> dan <strong>Suhu Air</strong> untuk memastikan lingkungan tumbuh tetap optimal, serta mengotomatisasi pengaktifan pompa sirkulasi air demi efisiensi dan hasil panen terbaik.
        </Typography>
      </Card>
    </Box>
  );
};

export default Dashboard;
