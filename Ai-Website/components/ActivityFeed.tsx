import "./ActivityFeed.css"

// Mock data for activity feed
const activities = [
  {
    id: 1,
    type: "new-order",
    title: "New Order Placed",
    description: "John Doe placed an order for Premium Headphones",
    time: "2 hours ago",
    icon: "📦",
    color: "#2196f3",
  },
  {
    id: 2,
    type: "new-customer",
    title: "New Customer",
    description: "Sarah Johnson created an account",
    time: "5 hours ago",
    icon: "👤",
    color: "#4caf50",
  },
  {
    id: 3,
    type: "refund",
    title: "Refund Processed",
    description: "Refund of $29.99 processed for David Clark",
    time: "Yesterday",
    icon: "💰",
    color: "#f44336",
  },
  {
    id: 4,
    type: "review",
    title: "New Review",
    description: "Michael Brown left a 5-star review for Smart Watch",
    time: "Yesterday",
    icon: "⭐",
    color: "#ffc107",
  },
]

const ActivityFeed = () => {
  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">Recent Activity</h3>
        <button className="view-all-btn">View All</button>
      </div>

      <div className="card-content">
        <ul className="activity-list">
          {activities.map((activity) => (
            <li key={activity.id} className="activity-item">
              <div className="activity-icon" style={{ backgroundColor: activity.color + "20", color: activity.color }}>
                {activity.icon}
              </div>
              <div className="activity-details">
                <div className="activity-title">{activity.title}</div>
                <div className="activity-description">{activity.description}</div>
                <div className="activity-time">{activity.time}</div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default ActivityFeed
