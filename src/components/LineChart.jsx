import { ResponsiveLine } from "@nivo/line";
import { useTheme } from "@mui/material";
import { tokens } from "../theme";
import { mockLineData as data } from "../data/mockData";

const LineChart = ({
  data: customData,
  isCustomLineColors = false,
  isDashboard = false,
}) => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const isDark = theme.palette.mode === "dark";

  const chartData =
    customData &&
    customData.length > 0 &&
    customData.some((s) => s.data && s.data.length > 0)
      ? customData
      : customData
      ? []
      : data;

  if (customData && chartData.length === 0) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100%",
          color: colors.grey[300],
          fontSize: "14px",
          transition: "all 0.3s ease",
        }}
      >
        Belum ada riwayat data sensor untuk ditampilkan
      </div>
    );
  }

  return (
    <ResponsiveLine
      data={chartData}
      theme={{
        axis: {
          domain: {
            line: {
              stroke: colors.grey[400],
            },
          },
          legend: {
            text: {
              fill: colors.grey[100],
              fontSize: 12,
            },
          },
          ticks: {
            line: {
              stroke: colors.grey[400],
              strokeWidth: 1,
            },
            text: {
              fill: colors.grey[300],
              fontSize: 11,
            },
          },
        },
        grid: {
          line: {
            stroke: isDark ? "rgba(255, 255, 255, 0.05)" : "rgba(0, 0, 0, 0.05)",
            strokeWidth: 1,
          },
        },
        legends: {
          text: {
            fill: colors.grey[100],
            fontSize: 12,
            fontWeight: 500,
          },
        },
        crosshair: {
          line: {
            stroke: colors.blueAccent[400],
            strokeWidth: 1,
            strokeOpacity: 0.65,
            strokeDasharray: "4 4",
          },
        },
      }}
      // Tooltip kustom rapi & elegan dengan warna seri sensor
      tooltip={({ point }) => (
        <div
          style={{
            background: isDark ? "#1e293b" : "#ffffff",
            color: isDark ? "#f8fafc" : "#0f172a",
            padding: "8px 12px",
            borderRadius: "8px",
            boxShadow: isDark
              ? "0 8px 24px rgba(0, 0, 0, 0.45), 0 0 1px rgba(255, 255, 255, 0.2)"
              : "0 6px 20px rgba(15, 23, 42, 0.15)",
            border: `1.5px solid ${point.serieColor || colors.blueAccent[500]}`,
            fontSize: "12px",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            zIndex: 9999,
            transition: "all 0.2s ease",
          }}
        >
          <span
            style={{
              display: "inline-block",
              width: "10px",
              height: "10px",
              borderRadius: "50%",
              backgroundColor: point.serieColor,
              boxShadow: `0 0 6px ${point.serieColor}`,
            }}
          />
          <div>
            <div style={{ fontWeight: 700, color: colors.grey[100] }}>
              {point.serieId}
            </div>
            <div style={{ color: colors.grey[300], fontSize: "11px", marginTop: "2px" }}>
              Nilai:{" "}
              <strong style={{ color: point.serieColor, fontSize: "13px" }}>
                {point.data.yFormatted ?? point.data.y}
              </strong>{" "}
              | Waktu: {point.data.x}
            </div>
          </div>
        </div>
      )}
      colors={isDashboard ? { datum: "color" } : { scheme: "nivo" }}
      margin={{ top: 40, right: 110, bottom: 60, left: 60 }}
      xScale={{ type: "point" }}
      yScale={{
        type: "linear",
        min: "auto",
        max: "auto",
        stacked: customData ? false : true,
        reverse: false,
      }}
      yFormat=" >-.1f"
      curve="catmullRom"
      axisTop={null}
      axisRight={null}
      axisBottom={{
        orient: "bottom",
        tickSize: 4,
        tickPadding: 6,
        tickRotation: customData ? -25 : 0,
        legend: isDashboard ? undefined : "Waktu",
        legendOffset: 36,
        legendPosition: "middle",
      }}
      axisLeft={{
        orient: "left",
        tickValues: 5,
        tickSize: 4,
        tickPadding: 6,
        tickRotation: 0,
        legend: isDashboard ? undefined : "Nilai Sensor",
        legendOffset: -44,
        legendPosition: "middle",
      }}
      enableGridX={false}
      enableGridY={true}
      // Titik dots pada grafik dengan efek hover interaktif
      pointSize={8}
      pointColor={{ theme: "background" }}
      pointBorderWidth={2.5}
      pointBorderColor={{ from: "serieColor" }}
      pointLabelYOffset={-12}
      useMesh={true}
      enableCrosshair={true}
      legends={[
        {
          anchor: "bottom-right",
          direction: "column",
          justify: false,
          translateX: 100,
          translateY: 0,
          itemsSpacing: 4,
          itemDirection: "left-to-right",
          itemWidth: 80,
          itemHeight: 20,
          itemOpacity: 0.85,
          symbolSize: 12,
          symbolShape: "circle",
          symbolBorderColor: "rgba(0, 0, 0, .5)",
          effects: [
            {
              on: "hover",
              style: {
                itemBackground: "rgba(255, 255, 255, 0.05)",
                itemOpacity: 1,
              },
            },
          ],
        },
      ]}
    />
  );
};

export default LineChart;
