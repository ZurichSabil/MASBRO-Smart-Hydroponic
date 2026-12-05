import { Box, IconButton, Typography, useTheme, Chip } from "@mui/material";
import { useContext } from "react";
import { ColorModeContext, tokens } from "../../theme";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import SpaIcon from "@mui/icons-material/Spa";

const Topbar = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const colorMode = useContext(ColorModeContext);
  const isDark = theme.palette.mode === "dark";

  return (
    <Box
      display="flex"
      justifyContent="space-between"
      alignItems="center"
      p={{ xs: "12px 16px", sm: "16px 24px" }}
      sx={{
        backgroundColor: colors.primary[400],
        borderBottom: `1px solid ${
          isDark ? "rgba(255, 255, 255, 0.06)" : "rgba(15, 23, 42, 0.08)"
        }`,
      }}
    >
      {/* JUDUL HEADER UTAMA / BRANDING PROYEK */}
      <Box display="flex" alignItems="center" gap={{ xs: "8px", sm: "12px" }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: { xs: "36px", sm: "40px" },
            height: { xs: "36px", sm: "40px" },
            borderRadius: "10px",
            backgroundColor: "rgba(59, 130, 246, 0.15)",
            border: `1px solid ${colors.blueAccent[500]}`,
          }}
        >
          <SpaIcon
            sx={{
              color: colors.blueAccent[400],
              fontSize: { xs: "22px", sm: "26px" },
            }}
          />
        </Box>
        <Box>
          <Typography
            variant="h3"
            fontWeight="bold"
            sx={{
              color: colors.grey[100],
              letterSpacing: "1px",
              lineHeight: 1.1,
              fontSize: { xs: "18px", sm: "24px" },
            }}
          >
            MASBRO
          </Typography>
          <Typography
            variant="caption"
            sx={{
              color: colors.grey[400],
              display: { xs: "none", md: "block" },
              fontSize: "11px",
              mt: "2px",
            }}
          >
            Monitoring Air Sawi Berbasis Internet of Things dan Otomatisasi
          </Typography>
        </Box>
      </Box>

      {/* ACTION ICONS & THEME TOGGLE */}
      <Box display="flex" alignItems="center" gap={{ xs: "8px", sm: "12px" }}>
        {/* Status System Badge */}
        <Chip
          label="● IoT Aktif"
          size="small"
          sx={{
            backgroundColor: "rgba(16, 185, 129, 0.15)",
            color: colors.greenAccent[400],
            fontWeight: 600,
            fontSize: { xs: "11px", sm: "12px" },
            borderRadius: "6px",
            border: "1px solid rgba(16, 185, 129, 0.3)",
          }}
        />

        {/* Toggle Mode Gelap / Terang */}
        <IconButton
          onClick={colorMode.toggleColorMode}
          sx={{
            color: colors.grey[100],
            backgroundColor: isDark
              ? "rgba(255, 255, 255, 0.05)"
              : "rgba(0, 0, 0, 0.04)",
            "&:hover": {
              backgroundColor: isDark
                ? "rgba(255, 255, 255, 0.1)"
                : "rgba(0, 0, 0, 0.08)",
            },
          }}
        >
          {theme.palette.mode === "dark" ? (
            <DarkModeOutlinedIcon fontSize="small" />
          ) : (
            <LightModeOutlinedIcon fontSize="small" />
          )}
        </IconButton>
      </Box>
    </Box>
  );
};

export default Topbar;
