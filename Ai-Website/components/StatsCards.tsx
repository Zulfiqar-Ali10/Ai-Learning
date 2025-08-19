import "./StatsCards.css"

const StatsCards = () => {
  return (
    <div className="stats-container">
      <div className="stat-card">
        <div className="stat-icon revenue">💰</div>
        <div className="stat-content">
          <h3>Total Revenue</h3>
          <p className="stat-value">$45,231.89</p>
          <p className="stat-change positive">+20.1% from last month</p>
          <div className="progress-bar">
            <div className="progress" style={{ width: "75%" }}></div>
          </div>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon orders">📦</div>
        <div className="stat-content">
          <h3>Orders</h3>
          <p className="stat-value">2,350</p>
          <p className="stat-change positive">+12.2% from last month</p>
          <div className="progress-bar">
            <div className="progress" style={{ width: "65%" }}></div>
          </div>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon customers">👥</div>
        <div className="stat-content">
          <h3>Customers</h3>
          <p className="stat-value">12,234</p>
          <p className="stat-change positive">+18.6% from last month</p>
          <div className="progress-bar">
            <div className="progress" style={{ width: "80%" }}></div>
          </div>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon conversion">📈</div>
        <div className="stat-content">
          <h3>Conversion Rate</h3>
          <p className="stat-value">3.24%</p>
          <p className="stat-change negative">-1.1% from last month</p>
          <div className="progress-bar">
            <div className="progress" style={{ width: "45%" }}></div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StatsCards
