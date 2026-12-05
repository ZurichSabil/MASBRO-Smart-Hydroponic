import { useState } from "react";
import {
  Box,
  Card,
  Typography,
  useTheme,
  Grid,
  Chip,
} from "@mui/material";
import { tokens } from "../../theme";
import Header from "../../components/Header";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import SensorsIcon from "@mui/icons-material/Sensors";
import MemoryIcon from "@mui/icons-material/Memory";
import WifiIcon from "@mui/icons-material/Wifi";
import StorageIcon from "@mui/icons-material/Storage";
import DevicesIcon from "@mui/icons-material/Devices";
import SpaIcon from "@mui/icons-material/Spa";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";

const Tentang = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const isDark = theme.palette.mode === "dark";

  // State untuk efek interaktif hover pada kotak alur kerja & panah penghubung
  const [hoveredStep, setHoveredStep] = useState(null);

  // Card style preset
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

  // 5 Tahap Alur Kerja Bahasa Sangat Sederhana
  const steps = [
    {
      id: 1,
      title: "Alat Pengukur",
      desc: "Mengecek suhu dan gizi air.",
      icon: <SensorsIcon sx={{ fontSize: "28px" }} />,
      badge: "Langkah 1",
    },
    {
      id: 2,
      title: "Pengolah Data",
      desc: "Memutuskan kapan pompa harus menyala.",
      icon: <MemoryIcon sx={{ fontSize: "28px" }} />,
      badge: "Langkah 2",
    },
    {
      id: 3,
      title: "Pengirim Pesan",
      desc: "Mengirim data lewat internet dengan cepat.",
      icon: <WifiIcon sx={{ fontSize: "28px" }} />,
      badge: "Langkah 3",
    },
    {
      id: 4,
      title: "Penyimpan Data",
      desc: "Menyimpan riwayat agar bisa dilihat kapan saja.",
      icon: <StorageIcon sx={{ fontSize: "28px" }} />,
      badge: "Langkah 4",
    },
    {
      id: 5,
      title: "Layar Pemantau",
      desc: "Menampilkan hasil di HP/laptop secara langsung.",
      icon: <DevicesIcon sx={{ fontSize: "28px" }} />,
      badge: "Langkah 5",
    },
  ];

  return (
    <Box m={{ xs: "16px", sm: "24px" }}>
      {/* HEADER HALAMAN */}
      <Box
        display="flex"
        flexDirection={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", sm: "center" }}
        gap="12px"
        mb="24px"
      >
        <Header
          title="TENTANG MASBRO"
          subtitle="Sistem Monitoring Air Sawi Berbasis Internet of Things dan Otomatisasi"
        />

        <Chip
          icon={<SpaIcon sx={{ color: `${colors.greenAccent[400]} !important` }} />}
          label="IoT Hidroponik Cerdas"
          size="medium"
          sx={{
            backgroundColor: "rgba(16, 185, 129, 0.15)",
            color: colors.greenAccent[400],
            fontWeight: 600,
            fontSize: "13px",
            border: "1px solid rgba(16, 185, 129, 0.3)",
            borderRadius: "8px",
            px: 1,
          }}
        />
      </Box>

      {/* KARTU RINGKASAN PROYEK MASBRO */}
      <Card sx={{ ...baseCardStyle, p: { xs: "20px", sm: "28px" }, mb: "28px" }}>
        <Typography
          variant="h4"
          fontWeight="bold"
          color={colors.grey[100]}
          gutterBottom
          sx={{ fontSize: { xs: "18px", sm: "22px" } }}
        >
          Apa Itu MASBRO?
        </Typography>
        <Typography
          variant="body1"
          color={colors.grey[300]}
          sx={{ lineHeight: 1.8, fontSize: { xs: "13px", sm: "14px" }, mb: "16px" }}
        >
          <strong>MASBRO</strong> merupakan singkatan dari <em>Monitoring Air Sawi Berbasis Internet of Things dan Otomatisasi</em>.
          Sistem ini dirancang khusus untuk mempermudah pemeliharaan tanaman sawi hidroponik. Melalui sensor cerdas, sistem secara mandiri memastikan air dan nutrisi selalu dalam kondisi prima sehingga tanaman tumbuh subur, segar, dan panen lebih optimal.
        </Typography>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={4}>
            <Box
              display="flex"
              alignItems="center"
              gap="10px"
              p="12px 16px"
              sx={{
                backgroundColor: isDark ? "rgba(255, 255, 255, 0.03)" : "rgba(0, 0, 0, 0.02)",
                borderRadius: "10px",
                border: `1px solid ${isDark ? "rgba(255, 255, 255, 0.05)" : "rgba(0, 0, 0, 0.05)"}`,
              }}
            >
              <CheckCircleOutlineIcon sx={{ color: colors.blueAccent[400], fontSize: "22px" }} />
              <Typography variant="body2" color={colors.grey[200]} fontWeight={500}>
                Pemantauan Real-Time 24 Jam
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Box
              display="flex"
              alignItems="center"
              gap="10px"
              p="12px 16px"
              sx={{
                backgroundColor: isDark ? "rgba(255, 255, 255, 0.03)" : "rgba(0, 0, 0, 0.02)",
                borderRadius: "10px",
                border: `1px solid ${isDark ? "rgba(255, 255, 255, 0.05)" : "rgba(0, 0, 0, 0.05)"}`,
              }}
            >
              <CheckCircleOutlineIcon sx={{ color: colors.greenAccent[400], fontSize: "22px" }} />
              <Typography variant="body2" color={colors.grey[200]} fontWeight={500}>
                Sirkulasi Pompa Otomatis
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Box
              display="flex"
              alignItems="center"
              gap="10px"
              p="12px 16px"
              sx={{
                backgroundColor: isDark ? "rgba(255, 255, 255, 0.03)" : "rgba(0, 0, 0, 0.02)",
                borderRadius: "10px",
                border: `1px solid ${isDark ? "rgba(255, 255, 255, 0.05)" : "rgba(0, 0, 0, 0.05)"}`,
              }}
            >
              <CheckCircleOutlineIcon sx={{ color: colors.blueAccent[400], fontSize: "22px" }} />
              <Typography variant="body2" color={colors.grey[200]} fontWeight={500}>
                Akses Mudah dari HP & Laptop
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Card>

      {/* SECTION DIAGRAM ALIR (FLOWCHART) ALUR KERJA */}
      <Box mb="16px">
        <Typography
          variant="h4"
          fontWeight="bold"
          color={colors.grey[100]}
          sx={{ fontSize: { xs: "18px", sm: "22px" } }}
        >
          Alur Kerja Sistem (Flowchart)
        </Typography>
        <Typography variant="body2" color={colors.grey[400]} mt="4px">
          Proses kerja sistem MASBRO dari pembacaan kondisi air sampai tampil di layar pemantau
        </Typography>
      </Box>

      {/* DIAGRAM FLOWCHART HORIZONTAL (DESKTOP) & VERTIKAL (HP) */}
      <Box
        display="flex"
        flexDirection={{ xs: "column", md: "row" }}
        alignItems="stretch"
        justifyContent="space-between"
        gap={{ xs: "12px", md: "8px" }}
        p={{ xs: "16px", sm: "24px" }}
        sx={{
          backgroundColor: isDark ? "rgba(30, 41, 59, 0.4)" : "rgba(255, 255, 255, 0.6)",
          borderRadius: "18px",
          border: `1px solid ${isDark ? "rgba(255, 255, 255, 0.05)" : "rgba(15, 23, 42, 0.08)"}`,
          boxShadow: isDark
            ? "0 4px 20px rgba(0, 0, 0, 0.25)"
            : "0 2px 14px rgba(15, 23, 42, 0.04)",
        }}
      >
        {steps.map((step, index) => {
          const isHovered = hoveredStep === step.id;
          // Panah aktif jika kotak saat ini atau kotak sebelum/sesudahnya sedang di-hover
          const isArrowActive =
            hoveredStep === step.id || hoveredStep === step.id + 1;

          return (
            <Box
              key={step.id}
              display="flex"
              flexDirection={{ xs: "column", md: "row" }}
              alignItems="center"
              flex={1}
            >
              {/* KOTAK LANGKAH (CARD INTERAKTIF) */}
              <Card
                onMouseEnter={() => setHoveredStep(step.id)}
                onMouseLeave={() => setHoveredStep(null)}
                sx={{
                  ...baseCardStyle,
                  flex: 1,
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  p: { xs: "16px", sm: "20px" },
                  cursor: "pointer",
                  position: "relative",
                  border: isHovered
                    ? `1.5px solid ${colors.blueAccent[400]}`
                    : `1px solid ${
                        isDark ? "rgba(255, 255, 255, 0.06)" : "rgba(15, 23, 42, 0.08)"
                      }`,
                  transform: isHovered ? "translateY(-6px)" : "translateY(0)",
                  boxShadow: isHovered
                    ? isDark
                      ? "0 14px 28px rgba(0, 0, 0, 0.5), 0 0 20px rgba(59, 130, 246, 0.3)"
                      : "0 12px 24px rgba(15, 23, 42, 0.12), 0 0 16px rgba(59, 130, 246, 0.2)"
                    : baseCardStyle.boxShadow,
                }}
              >
                {/* Header Kotak: Badge Langkah & Ikon */}
                <Box
                  display="flex"
                  justifyContent="space-between"
                  alignItems="center"
                  mb="12px"
                >
                  <Chip
                    label={step.badge}
                    size="small"
                    sx={{
                      backgroundColor: isHovered
                        ? colors.blueAccent[600]
                        : "rgba(59, 130, 246, 0.15)",
                      color: isHovered ? "#ffffff" : colors.blueAccent[300],
                      fontWeight: 600,
                      fontSize: "11px",
                      borderRadius: "6px",
                      transition: "all 0.3s ease",
                    }}
                  />
                  <Box
                    sx={{
                      color: isHovered ? colors.blueAccent[400] : colors.grey[300],
                      transform: isHovered ? "scale(1.18)" : "scale(1)",
                      transition: "all 0.3s ease",
                    }}
                  >
                    {step.icon}
                  </Box>
                </Box>

                {/* Judul Kotak */}
                <Typography
                  variant="h5"
                  fontWeight="bold"
                  sx={{
                    color: isHovered ? colors.blueAccent[300] : colors.grey[100],
                    fontSize: { xs: "15px", sm: "16px" },
                    mb: "8px",
                    transition: "color 0.3s ease",
                  }}
                >
                  {step.title}
                </Typography>

                {/* Keterangan Kotak (Bahasa Sangat Sederhana) */}
                <Typography
                  variant="body2"
                  sx={{
                    color: colors.grey[300],
                    fontSize: { xs: "12px", sm: "13px" },
                    lineHeight: 1.5,
                  }}
                >
                  {step.desc}
                </Typography>
              </Card>

              {/* IKON PANAH PENGHUBUNG (ArrowForward di Desktop, ArrowDownward di HP) */}
              {index < steps.length - 1 && (
                <Box
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  sx={{
                    py: { xs: 1.5, md: 0 },
                    px: { xs: 0, md: 1 },
                    minWidth: { md: "38px" },
                    transition: "all 0.3s ease",
                  }}
                >
                  {/* Panah Mendatar (Layar Komputer & Laptop) */}
                  <ArrowForwardIcon
                    sx={{
                      display: { xs: "none", md: "block" },
                      fontSize: "28px",
                      color: isArrowActive
                        ? `${colors.blueAccent[400]} !important`
                        : isDark
                        ? "rgba(255, 255, 255, 0.25)"
                        : "rgba(15, 23, 42, 0.3)",
                      transform: isArrowActive
                        ? "scale(1.28) translateX(4px)"
                        : "scale(1)",
                      filter: isArrowActive
                        ? "drop-shadow(0 0 8px rgba(96, 165, 250, 0.8))"
                        : "none",
                      transition: "all 0.3s ease",
                    }}
                  />

                  {/* Panah Ke Bawah (Layar HP / Mobile) */}
                  <ArrowDownwardIcon
                    sx={{
                      display: { xs: "block", md: "none" },
                      fontSize: "28px",
                      color: isArrowActive
                        ? `${colors.blueAccent[400]} !important`
                        : isDark
                        ? "rgba(255, 255, 255, 0.25)"
                        : "rgba(15, 23, 42, 0.3)",
                      transform: isArrowActive
                        ? "scale(1.28) translateY(4px)"
                        : "scale(1)",
                      filter: isArrowActive
                        ? "drop-shadow(0 0 8px rgba(96, 165, 250, 0.8))"
                        : "none",
                      transition: "all 0.3s ease",
                    }}
                  />
                </Box>
              )}
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};

export default Tentang;

