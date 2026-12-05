import { useState } from "react";
import { ProSidebar, Menu, MenuItem } from "react-pro-sidebar";
import { Box, IconButton, Typography, useTheme } from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import "react-pro-sidebar/dist/css/styles.css";
import { tokens } from "../../theme";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import TimelineOutlinedIcon from "@mui/icons-material/TimelineOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import MenuOutlinedIcon from "@mui/icons-material/MenuOutlined";
import SpaIcon from "@mui/icons-material/Spa";

const Item = ({ title, to, icon, selected, setSelected }) => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  return (
    <MenuItem
      active={selected === title}
      style={{
        color: colors.grey[100],
      }}
      onClick={() => setSelected(title)}
      icon={icon}
    >
      <Typography sx={{ fontSize: "14px", fontWeight: 500 }}>{title}</Typography>
      <Link to={to} />
    </MenuItem>
  );
};

const Sidebar = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Sesuaikan menu aktif dengan route URL saat ini
  const currentTitle =
    location.pathname === "/riwayat" || location.pathname === "/hidroponik"
      ? "Riwayat Sensor"
      : location.pathname === "/tentang"
      ? "Tentang MASBRO"
      : "Dashboard";
  const [selected, setSelected] = useState(currentTitle);

  return (
    <Box
      sx={{
        "& .pro-sidebar-inner": {
          background: `${colors.primary[400]} !important`,
        },
        "& .pro-icon-wrapper": {
          backgroundColor: "transparent !important",
        },
        "& .pro-inner-item": {
          padding: "10px 24px 10px 20px !important",
          transition: "all 0.2s ease",
        },
        "& .pro-inner-item:hover": {
          color: `${colors.blueAccent[400]} !important`,
          backgroundColor: "rgba(59, 130, 246, 0.08) !important",
        },
        "& .pro-menu-item.active": {
          color: `${colors.blueAccent[400]} !important`,
          backgroundColor: "rgba(59, 130, 246, 0.15) !important",
          borderRight: `4px solid ${colors.blueAccent[500]}`,
        },
      }}
    >
      <ProSidebar collapsed={isCollapsed}>
        <Menu iconShape="square">
          {/* HEADER / TOGGLE LOGO */}
          <MenuItem
            onClick={() => setIsCollapsed(!isCollapsed)}
            icon={isCollapsed ? <MenuOutlinedIcon /> : undefined}
            style={{
              margin: "12px 0 20px 0",
              color: colors.grey[100],
            }}
          >
            {!isCollapsed && (
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                ml="12px"
              >
                <Box display="flex" alignItems="center" gap="8px">
                  <SpaIcon sx={{ color: colors.blueAccent[400], fontSize: "24px" }} />
                  <Typography
                    variant="h4"
                    fontWeight="bold"
                    color={colors.grey[100]}
                    letterSpacing="1px"
                  >
                    MASBRO
                  </Typography>
                </Box>
                <IconButton onClick={() => setIsCollapsed(!isCollapsed)}>
                  <MenuOutlinedIcon />
                </IconButton>
              </Box>
            )}
          </MenuItem>

          {/* PROJECT BRANDING / AVATAR */}
          {!isCollapsed && (
            <Box mb="28px" px="16px">
              <Box
                display="flex"
                flexDirection="column"
                alignItems="center"
                justifyContent="center"
                p="16px"
                sx={{
                  backgroundColor: "rgba(255, 255, 255, 0.03)",
                  borderRadius: "12px",
                  border: `1px solid ${
                    theme.palette.mode === "dark"
                      ? "rgba(255, 255, 255, 0.06)"
                      : "rgba(0, 0, 0, 0.06)"
                  }`,
                }}
              >
                <Box
                  sx={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "rgba(59, 130, 246, 0.15)",
                    border: `2px solid ${colors.blueAccent[500]}`,
                    mb: "10px",
                  }}
                >
                  <SpaIcon sx={{ color: colors.blueAccent[400], fontSize: "32px" }} />
                </Box>
                <Typography
                  variant="h5"
                  color={colors.grey[100]}
                  fontWeight="bold"
                  textAlign="center"
                >
                  MASBRO IoT
                </Typography>
                <Typography
                  variant="caption"
                  color={colors.grey[400]}
                  textAlign="center"
                  sx={{ fontSize: "11px", mt: "2px" }}
                >
                  Monitoring Air Sawi
                </Typography>
              </Box>
            </Box>
          )}

          {/* MENU ITEMS UTAMA */}
          <Box paddingLeft={isCollapsed ? undefined : "8px"} paddingRight={isCollapsed ? undefined : "8px"}>
            <Item
              title="Dashboard"
              to="/"
              icon={<HomeOutlinedIcon />}
              selected={selected}
              setSelected={setSelected}
            />

            <Item
              title="Riwayat Sensor"
              to="/riwayat"
              icon={<TimelineOutlinedIcon />}
              selected={selected}
              setSelected={setSelected}
            />

            <Item
              title="Tentang MASBRO"
              to="/tentang"
              icon={<InfoOutlinedIcon />}
              selected={selected}
              setSelected={setSelected}
            />
          </Box>
        </Menu>
      </ProSidebar>
    </Box>
  );
};

export default Sidebar;
