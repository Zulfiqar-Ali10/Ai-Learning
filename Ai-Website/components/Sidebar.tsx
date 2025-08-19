import type React from "react"
import "./Sidebar.css"

interface SidebarProps {
  isOpen: boolean
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen }) => {
  return (
    <aside className={`sidebar ${isOpen ? "open" : "closed"}`}>
      <div className="sidebar-header">
        <h2 className="logo">ShopAdmin</h2>
      </div>

      <nav className="sidebar-nav">
        <ul>
          <li className="active">
            <a href="#">
              <span className="icon">📊</span>
              <span>Dashboard</span>
            </a>
          </li>
          <li>
            <a href="#">
              <span className="icon">📈</span>
              <span>Analytics</span>
            </a>
          </li>
          <li>
            <a href="#">
              <span className="icon">📦</span>
              <span>Products</span>
            </a>
          </li>
          <li>
            <a href="#">
              <span className="icon">🛒</span>
              <span>Orders</span>
            </a>
          </li>
          <li>
            <a href="#">
              <span className="icon">👥</span>
              <span>Customers</span>
            </a>
          </li>
          <li>
            <a href="#">
              <span className="icon">💰</span>
              <span>Transactions</span>
            </a>
          </li>

          <li className="nav-divider">Settings</li>

          <li>
            <a href="#">
              <span className="icon">⚙️</span>
              <span>General</span>
            </a>
          </li>
          <li>
            <a href="#">
              <span className="icon">👤</span>
              <span>Account</span>
            </a>
          </li>
          <li>
            <a href="#">
              <span className="icon">🔒</span>
              <span>Security</span>
            </a>
          </li>
          <li>
            <a href="#">
              <span className="icon">❓</span>
              <span>Help</span>
            </a>
          </li>
        </ul>
      </nav>

      <div className="sidebar-footer">
        <button className="logout-btn">
          <span className="icon">🚪</span>
          <span>Logout</span>
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
