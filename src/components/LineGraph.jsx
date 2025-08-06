import React from "react";
import styles from "./Dogecoin.module.css";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import LineGraphTable from "./LineGraphTable";

// Generate 30-day dummy data
const generate30DayData = () => {
  const today = new Date();
  const data = [];
  let basePrice = 0.18;

  for (let i = 29; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    const dateString = date.toISOString().split("T")[0];
    const open = +(basePrice + (Math.random() - 0.5) * 0.01).toFixed(6);
    const high = +(open + Math.random() * 0.015).toFixed(6);
    const low = +(open - Math.random() * 0.015).toFixed(6);
    const close = +(low + Math.random() * (high - low)).toFixed(6);
    basePrice = close;
    const volume = +(0.3 + Math.random() * 0.3).toFixed(6);

    data.push({ date: dateString, open, high, low, close, volume });
  }

  return data;
};

// ✨ Active bar hover with glowing effect
const renderActiveBar = (props) => {
  const { x, y, width, height, fill } = props;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        fill={fill}
        stroke="#FFD700"
        strokeWidth={2}
        filter="url(#glow)"
      />
    </g>
  );
};

const Dashboard = () => {
  const data = generate30DayData();

  return (
    <div className={styles.container}>
      {/*  Line Graph Section */}
      <div
        style={{
          width: "100%",
          height: 500,
          padding: "60px 20px",
          backgroundColor: "#1e1e1e",
          border: "1px solid #FFD700",
          borderRadius: "12px",
          marginBottom: "30px",
          color: "#fff",
        }}
      >
        <h2 style={{ color: "#FFD700" }}>Dogecoin - Price Metrics</h2>
        <ResponsiveContainer>
          <LineChart
            data={data}
            margin={{ top: 20, right: 30, left: 30, bottom: 20 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#444" />
            <XAxis dataKey="date" stroke="#ccc" />
            <YAxis
              label={{
                value: "Price (USD)",
                angle: -90,
                position: "insideLeft",
                fill: "#fff",
              }}
              tickFormatter={(val) => val.toFixed(3)}
              stroke="#ccc"
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#2a2a2a",
                border: "1px solid #FFD700",
                color: "#FFD700",
                borderRadius: "8px",
              }}
              labelStyle={{ color: "#FFD700" }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="low"
              stroke="#8884d8"
              dot={false}
              name="Low"
            />
            <Line
              type="monotone"
              dataKey="high"
              stroke="#ff7300"
              dot={false}
              name="High"
            />
            <Line
              type="monotone"
              dataKey="open"
              stroke="#1f78b4"
              dot={false}
              name="Open"
            />
            <Line
              type="monotone"
              dataKey="close"
              stroke="#d62728"
              dot={false}
              name="Close"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/*  Bar Graph Section */}
      <div
        style={{
          width: "100%",
          height: 500,
          padding: "60px 20px",
          backgroundColor: "#1e1e1e",
          border: "1px solid #FFD700",
          borderRadius: "12px",
          marginBottom: "30px",
          color: "#fff",
        }}
      >
        <h2 style={{ color: "#FFD700" }}>Volume Over Last 30 Days</h2>
        <ResponsiveContainer>
          <BarChart
            data={data}
            margin={{ top: 20, right: 30, left: 30, bottom: 20 }}
          >
            <defs>
              <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke="#444" />
            <XAxis dataKey="date" stroke="#ccc" />
            <YAxis
              tickFormatter={(value) =>
                value >= 1e9
                  ? `${(value / 1e9).toFixed(1)}B`
                  : value >= 1e6
                  ? `${(value / 1e6).toFixed(1)}M`
                  : value.toFixed(3)
              }
              stroke="#ccc"
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#2a2a2a",
                border: "1px solid #FFD700",
                color: "#FFD700",
                borderRadius: "8px",
              }}
              labelStyle={{ color: "#FFD700" }}
            />
            <Legend />
            <Bar
              dataKey="volume"
              fill="#FFD700"
              name="Volume"
              activeBar={false}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/*  Table Section */}
      <LineGraphTable data={data} />
    </div>
  );
};

export default Dashboard;
