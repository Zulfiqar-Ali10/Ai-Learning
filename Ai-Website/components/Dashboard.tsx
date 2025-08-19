"use client"
import { useState } from "react"
import Sidebar from "./Sidebar"
import Header from "./Header"
import StatsCards from "./StatsCards"
import RevenueChart from "./RevenueChart"
import RecentOrders from "./RecentOrders"
import TopProducts from "./TopProducts"
import ActivityFeed from "./ActivityFeed"
import "./Dashboard.css"

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen)
  }

  return (
    <div className="dashboard-container">
      <Sidebar isOpen={sidebarOpen} />

      <div className={`main-content ${sidebarOpen ? "sidebar-open" : ""}`}>
        <Header toggleSidebar={toggleSidebar} />

        <main className="dashboard-main">
          <div className="page-title">
            <h1>Dashboard</h1>
            <select className="period-selector">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 3 months</option>
              <option>Last 12 months</option>
            </select>
          </div>

          <StatsCards />

          <div className="dashboard-row">
            <div className="dashboard-col large">
              <RevenueChart />
            </div>
            <div className="dashboard-col small">
              <ActivityFeed />
            </div>
          </div>

          <div className="dashboard-row">
            <div className="dashboard-col large">
              <RecentOrders />
            </div>
            <div className="dashboard-col small">
              <TopProducts />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default Dashboard
