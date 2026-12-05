import { Box, Typography, useTheme } from "@mui/material";
import { tokens } from "../theme";
import ProgressCircle from "./ProgressCircle";

const StatBox = ({
  title,
  subtitle,
  icon,
  progress,
  increase,
  titleColor,
  increaseColor,
}) => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  return (
    <Box width="100%" p={{ xs: "4px", sm: "8px" }}>
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Box>
          <Box
            className="stat-icon"
            sx={{
              display: "inline-flex",
              transition: "all 0.3s ease",
            }}
          >
            {icon}
          </Box>
          <Typography
            variant="h3"
            fontWeight="bold"
            sx={{
              color: titleColor || colors.grey[100],
              mt: "6px",
              fontSize: { xs: "20px", sm: "24px" },
              transition: "color 0.3s ease",
            }}
          >
            {title}
          </Typography>
        </Box>
        {progress !== undefined && progress !== null && progress !== false && (
          <Box
            sx={{
              transition: "transform 0.3s ease",
              "&:hover": {
                transform: "scale(1.08)",
              },
            }}
          >
            <ProgressCircle progress={progress} />
          </Box>
        )}
      </Box>
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mt="10px"
        flexWrap="wrap"
        gap="4px"
      >
        <Typography
          variant="h6"
          sx={{
            color: colors.grey[300],
            fontWeight: 500,
            fontSize: { xs: "12px", sm: "14px" },
          }}
        >
          {subtitle}
        </Typography>
        {increase && (
          <Typography
            variant="h6"
            sx={{
              color: increaseColor || colors.greenAccent[500],
              fontWeight: 600,
              fontSize: { xs: "12px", sm: "13px" },
            }}
          >
            {increase}
          </Typography>
        )}
      </Box>
    </Box>
  );
};

export default StatBox;
