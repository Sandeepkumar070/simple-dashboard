import React from "react";
import "./Dashboard.css";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

const Dashboard = () => {
  const cards = [
    {
      title: "Total Products",
      value: "1,250",
      unit: "Items",
      time: "Updated 5m ago",
      description: "Total products recorded today across monitored lines.",
      status: "Good",
      color: "blue",
      showCircle: true,
    },
    {
      title: "OK",
      value: "1,100",
      unit: "Items",
      time: "Updated 3m ago",
      description: "Total OK items recorded today across monitored lines.",
      status: "Excellent",
      color: "green",
    },
    {
      title: "NG",
      value: "150",
      unit: "Items",
      time: "Updated 2m ago",
      description: "Total defective items recorded today across monitored lines.",
      status: "High",
      color: "red",
    },
    {
      title: "Performance %",
      value: "92%",
      time: "Updated just now",
      description: "Current line performance based on production data.",
      status: "Good",
      color: "orange",
      showProgress: true,
      progressValue: 92,
    },
    {
      title: "OEE %",
      value: "87%",
      time: "Updated just now",
      description: "Overall Equipment Effectiveness recorded today.",
      status: "Good",
      color: "purple",
      showProgress: true,
      progressValue: 87,
    },
  ];

  const circularCharts = [
    { value: 30 },
    { value: 50 },
    { value: 90 },
    { value: 90 },
    { value: 60 },
    { value: 80 },
  ];

  const lineData = [
    { name: "Mon", NG: 80, Actual: 900, Production: 1000 },
    { name: "Tue", NG: 85, Actual: 808, Production: 1200 },
    { name: "Wed", NG: 78, Actual: 902, Production: 1100 },
    { name: "Thu", NG: 88, Actual: 901, Production: 1300 },
    { name: "Fri", NG: 82, Actual: 870, Production: 1150 },
  ];

  const barData = [
    { name: "W 1", LossA: 30, LossB: 20, LossC: 25 },
    { name: "W 2", LossA: 20, LossB: 15, LossC: 10 },
    { name: "W 3", LossA: 25, LossB: 30, LossC: 35 },
    { name: "W 4", LossA: 15, LossB: 25, LossC: 20 },
  ];

  const pieData = [
    { name: "Line-A", value: 35 },
    { name: "Line-B", value: 25 },
    { name: "Line-C", value: 20 },
    { name: "Line-D", value: 20 },
  ];

  const COLORS = ["#4a90e2", "#43a047", "#fb8c00", "#8e24aa"];

  return (
    <div className="dashboard-container">
      {/* === Top 5 Cards === */}
      <div className="card-grid">
        {cards.map((card, index) => (
          <div key={index} className={`modern-card ${card.color}`}>
            <div className="card-header">
              <h3>{card.title}</h3>
              <span className={`status-tag ${card.status.toLowerCase()}`}>
                {card.status}
              </span>
            </div>
            <p className="update-time">{card.time}</p>
            <h2 className="card-value">
              {card.showCircle && <span className="quality-circle"></span>}
              {card.value} <span className="unit">{card.unit}</span>
            </h2>
            {card.showProgress && (
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${card.progressValue}%` }}
                ></div>
              </div>
            )}
            <p className="description">{card.description}</p>
            <div className="button-row">
              <button className="btn btn-outline">View</button>
              <button className="btn btn-filled">Ack</button>
            </div>
          </div>
        ))}
      </div>

      {/* === Charts Section === */}
      <div className="chart-grid">
        {/* Line Chart */}
        <div className="chart-card">
          <h3>NG, Actual & Production</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="NG" stroke="#4a90e2" strokeWidth={2} />
                <Line type="monotone" dataKey="Actual" stroke="#43a047" strokeWidth={2} />
                <Line type="monotone" dataKey="Production" stroke="#fb8c00" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bar Chart */}
        <div className="chart-card">
          <h3>Weekly Loss Time</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="LossA" fill="#4a90e2" />
                <Bar dataKey="LossB" fill="#43a047" />
                <Bar dataKey="LossC" fill="#fb8c00" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart */}
        <div className="chart-card">
          <h3>Energy Consumption</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" outerRadius={60} label dataKey="value">
                  {pieData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* === Circular Charts === */}
     <div className="circle-section">

  <div className="circle-chart-grid">
    {circularCharts.map((item, i) => {
      const colors = ["#4a90e2", "#43a047", "#fb8c00", "#e53935", "#8e24aa", "#00acc1"];
      const strokeColor = colors[i % colors.length];

      const labels = [
        "Availability %",
        "Quality %",
        "Net Available Time (min)",
        "Loss Time (min)",
        "T. Safety",
        "Total Users",
      ];

      return (
        <div key={i} className="circle-chart-wrapper">
          <div className="circle-chart">
            <svg viewBox="0 0 36 36" className="circular-chart">
              <path
                className="circle-bg"
                d="M18 2.0845
                  a 15.9155 15.9155 0 0 1 0 31.831
                  a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="circle"
                stroke={strokeColor}
                strokeDasharray={`${item.value}, 100`}
                d="M18 2.0845
                  a 15.9155 15.9155 0 0 1 0 31.831
                  a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <text x="18" y="20.35" className="percentage">
                {item.value}
              </text>
            </svg>
          </div>

          <div
            className="chart-label"
            style={{ backgroundColor: `${strokeColor}20`, color: strokeColor }}
          >
            {labels[i] || `Metric ${i + 1}`}
          </div>
        </div>
      );
    })}
  </div>
</div>

    </div>
  );
};

export default Dashboard;
