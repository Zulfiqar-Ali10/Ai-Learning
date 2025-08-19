"use client"

import type React from "react"
import "./Header.css"

interface HeaderProps {
  toggleSidebar: () => void
}

const Header: React.FC<HeaderProps> = ({ toggleSidebar }) => {
  return (
    <header className="header">
      <div className="header-left">
        <button className="menu-toggle" onClick={toggleSidebar}>
          ☰
        </button>
        <div className="search-bar">
          <input type="text" placeholder="Search..." />
          <button className="search-button">🔍</button>
        </div>
      </div>

      <div className="header-right">
        <div className="header-icons">
          <button className="icon-button">
            🔔<span className="badge">3</span>
          </button>
          <button className="icon-button">
            ✉️
            <span className="badge">5</span>
          </button>
        </div>

        <div className="user-profile">
          <img
            src="https://ui-avatars.com/api/?name=Admin+User&background=3498db&color=fff"
            alt="Admin User"
            className="avatar"
          />
          <div className="user-info">
            <h4>Admin User</h4>
            <p>Administrator</p>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
