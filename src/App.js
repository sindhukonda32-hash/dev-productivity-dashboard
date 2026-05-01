import React from "react";
import "./App.css";

function App() {
  const data = {
    name: "Rahul",
    leadTime: 5,
    cycleTime: 3,
    bugRate: 12,
    deployments: 4,
    prs: 25
  };

  const insights = [];

  if (data.leadTime > 4) {
    insights.push("Lead time is high → Code reviews may be slowing delivery.");
  }

  if (data.bugRate > 10) {
    insights.push("High bug rate → Improve testing before deployment.");
  }

  if (data.deployments < 5) {
    insights.push("Low deployment frequency → Try smaller, frequent releases.");
  }

  if (data.prs > 20) {
    insights.push("Strong PR activity → Good contribution level.");
  }

  const getColor = (value, type) => {
    if (type === "bugRate") return value > 10 ? "#ffcccc" : "#ccffcc";
    if (type === "leadTime") return value > 4 ? "#ffcccc" : "#ccffcc";
    if (type === "deployments") return value < 5 ? "#ffcccc" : "#ccffcc";
    return "#f4f4f4";
  };

  const cardStyle = {
    padding: "15px",
    borderRadius: "10px",
    minWidth: "150px",
    textAlign: "center",
    fontWeight: "bold",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>🚀 Developer Productivity Dashboard</h1>
      <h2>{data.name}</h2>

      <div style={{ display: "flex", gap: "20px", marginTop: "20px", flexWrap: "wrap" }}>
        
        <div style={{ ...cardStyle, background: getColor(data.leadTime, "leadTime") }}>
          Lead Time: {data.leadTime} days
        </div>

        <div style={{ ...cardStyle }}>
          Cycle Time: {data.cycleTime} days
        </div>

        <div style={{ ...cardStyle, background: getColor(data.bugRate, "bugRate") }}>
          Bug Rate: {data.bugRate}%
        </div>

        <div style={{ ...cardStyle, background: getColor(data.deployments, "deployments") }}>
          Deployments: {data.deployments}/month
        </div>

        <div style={{ ...cardStyle }}>
          PRs: {data.prs}
        </div>

      </div>

      <h2 style={{ marginTop: "30px" }}>📊 Insights</h2>

      <ul>
        {insights.map((item, index) => (
          <li key={index} style={{ marginBottom: "10px" }}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;