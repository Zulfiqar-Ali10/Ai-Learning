"use client"

import { useState } from "react"
import "./RevenueChart.css"

const RevenueChart = () => {
  const [activeTab, setActiveTab] = useState("weekly")

  // Mock data for the chart
  const weeklyData = [4500, 6000, 5200, 7800, 6200, 8500, 7300]
  const monthlyData = [32000, 28000, 42000, 38000, 45000, 50000, 58000, 60000, 55000, 65000, 70000, 68000]

  const data = activeTab === "weekly" ? weeklyData : monthlyData
  const labels =
    activeTab === "weekly"
      ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
      : ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

  // Find max value for scaling
  const maxValue = Math.max(...data)

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">Revenue Overview</h3>
        <div className="chart-tabs">
          <button
            className={`tab-btn ${activeTab === "weekly" ? "active" : ""}`}
            onClick={() => setActiveTab("weekly")}
          >
            Weekly
          </button>
          <button
            className={`tab-btn ${activeTab === "monthly" ? "active" : ""}`}
            onClick={() => setActiveTab("monthly")}
          >
            Monthly
          </button>
        </div>
      </div>

      <div className="card-content">
        <div className="chart">
          <div className="chart-bars">
            {data.map((value, index) => (
              <div key={index} className="chart-bar-container">
                <div
                  className="chart-bar"
                  style={{ height: `${(value / maxValue) * 100}%` }}
                  title={`$${value.toLocaleString()}`}
                ></div>
                <div className="chart-label">{labels[index]}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default RevenueChart
