import { createContext, useState, useMemo } from "react";
import { createTheme } from "@mui/material/styles";

// Color design tokens (Slate / Zinc & Calm Blue IoT Palette)
export const tokens = (mode) => ({
  ...(mode === "dark"
    ? {
        // Slate-based neutral grey for dark mode
        grey: {
          100: "#f8fafc", // Text utama (Slate 50)
          200: "#e2e8f0",
          300: "#cbd5e1",
          400: "#94a3b8", // Muted text (Slate 400)
          500: "#64748b",
          600: "#475569",
          700: "#334155",
          800: "#1e293b",
          900: "#0f172a",
        },
        // Slate / Zinc dark mode foundation
        primary: {
          100: "#93c5fd",
          200: "#60a5fa",
          300: "#3b82f6",
          400: "#1e293b", // Slate 800: Cards, Sidebar, container surface
          500: "#0f172a", // Slate 900: Default app background
          600: "#0b1120",
          700: "#090d16",
          800: "#06090e",
          900: "#030508",
        },
        // Tenang & natural emerald green (untuk status optimal/sensor)
        greenAccent: {
          100: "#dcfce7",
          200: "#bbf7d0",
          300: "#86efac",
          400: "#4ade80",
          500: "#10b981", // Emerald 500
          600: "#059669",
          700: "#047857",
          800: "#065f46",
          900: "#064e3b",
        },
        // Tenang rose/red (untuk status warning)
        redAccent: {
          100: "#ffe4e6",
          200: "#fecdd3",
          300: "#fda4af",
          400: "#fb7185",
          500: "#f43f5e",
          600: "#e11d48",
          700: "#be123c",
          800: "#9f1239",
          900: "#881337",
        },
        // Tenang profesional IoT blue (#2563eb / Royal Blue)
        blueAccent: {
          100: "#eff6ff",
          200: "#dbeafe",
          300: "#93c5fd",
          400: "#60a5fa",
          500: "#3b82f6",
          600: "#2563eb", // Primary IoT blue (#2563eb)
          700: "#1d4ed8",
          800: "#1e40af",
          900: "#1e3a8a",
        },
      }
    : {
        // Slate-based neutral grey for light mode
        grey: {
          100: "#0f172a", // Text utama (Slate 900)
          200: "#1e293b",
          300: "#334155",
          400: "#475569",
          500: "#64748b",
          600: "#94a3b8",
          700: "#cbd5e1",
          800: "#e2e8f0",
          900: "#f8fafc",
        },
        // Clean white & slate-50 light mode foundation
        primary: {
          100: "#1e3a8a",
          200: "#1e40af",
          300: "#1d4ed8",
          400: "#ffffff", // Putih bersih untuk Card / Surface
          500: "#f8fafc", // Putih bersih (Slate 50) untuk background default
          600: "#f1f5f9",
          700: "#e2e8f0",
          800: "#cbd5e1",
          900: "#94a3b8",
        },
        // Tenang emerald green
        greenAccent: {
          100: "#064e3b",
          200: "#065f46",
          300: "#047857",
          400: "#059669",
          500: "#10b981",
          600: "#4ade80",
          700: "#86efac",
          800: "#bbf7d0",
          900: "#dcfce7",
        },
        // Tenang red/rose
        redAccent: {
          100: "#881337",
          200: "#9f1239",
          300: "#be123c",
          400: "#e11d48",
          500: "#f43f5e",
          600: "#fb7185",
          700: "#fda4af",
          800: "#fecdd3",
          900: "#ffe4e6",
        },
        // Tenang profesional IoT blue
        blueAccent: {
          100: "#1e3a8a",
          200: "#1e40af",
          300: "#1d4ed8",
          400: "#2563eb",
          500: "#3b82f6",
          600: "#60a5fa",
          700: "#93c5fd",
          800: "#bfdbfe",
          900: "#dbeafe",
        },
      }),
});

// MUI Theme settings
export const themeSettings = (mode) => {
  const colors = tokens(mode);
  return {
    palette: {
      mode: mode,
      ...(mode === "dark"
        ? {
            // Dark mode palette: Slate/Zinc + Calm Blue Primary
            primary: {
              main: "#2563eb",
            },
            secondary: {
              main: colors.greenAccent[500],
            },
            neutral: {
              dark: colors.grey[700],
              main: colors.grey[500],
              light: colors.grey[100],
            },
            background: {
              default: colors.primary[500], // #0f172a Slate 900
              paper: colors.primary[400],   // #1e293b Slate 800
            },
          }
        : {
            // Light mode palette: Clean White + Calm Blue Primary
            primary: {
              main: "#2563eb",
            },
            secondary: {
              main: colors.greenAccent[500],
            },
            neutral: {
              dark: colors.grey[700],
              main: colors.grey[500],
              light: colors.grey[100],
            },
            background: {
              default: "#f8fafc", // Putih bersih (Slate 50)
              paper: "#ffffff",   // Putih murni untuk Card
            },
          }),
    },
    typography: {
      fontFamily: ["Source Sans Pro", "sans-serif"].join(","),
      fontSize: 12,
      h1: {
        fontFamily: ["Source Sans Pro", "sans-serif"].join(","),
        fontSize: 40,
      },
      h2: {
        fontFamily: ["Source Sans Pro", "sans-serif"].join(","),
        fontSize: 32,
      },
      h3: {
        fontFamily: ["Source Sans Pro", "sans-serif"].join(","),
        fontSize: 24,
      },
      h4: {
        fontFamily: ["Source Sans Pro", "sans-serif"].join(","),
        fontSize: 20,
      },
      h5: {
        fontFamily: ["Source Sans Pro", "sans-serif"].join(","),
        fontSize: 16,
      },
      h6: {
        fontFamily: ["Source Sans Pro", "sans-serif"].join(","),
        fontSize: 14,
      },
    },
  };
};

// Context for color mode
export const ColorModeContext = createContext({
  toggleColorMode: () => {},
});

export const useMode = () => {
  const [mode, setMode] = useState("dark");

  const colorMode = useMemo(
    () => ({
      toggleColorMode: () =>
        setMode((prev) => (prev === "light" ? "dark" : "light")),
    }),
    []
  );

  const theme = useMemo(() => createTheme(themeSettings(mode)), [mode]);
  return [theme, colorMode];
};
