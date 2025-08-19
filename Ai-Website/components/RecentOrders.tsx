import "./RecentOrders.css"

// Mock data for recent orders
const orders = [
  {
    id: "ORD-7352",
    customer: {
      name: "John Doe",
      email: "john@example.com",
      avatar: "JD",
    },
    status: "completed",
    product: "Premium Headphones",
    date: "Mar 24, 2024",
    amount: "$299.99",
  },
  {
    id: "ORD-7351",
    customer: {
      name: "Sarah Johnson",
      email: "sarah@example.com",
      avatar: "SJ",
    },
    status: "processing",
    product: "Wireless Keyboard",
    date: "Mar 23, 2024",
    amount: "$89.99",
  },
  {
    id: "ORD-7350",
    customer: {
      name: "Michael Brown",
      email: "michael@example.com",
      avatar: "MB",
    },
    status: "completed",
    product: "Smart Watch",
    date: "Mar 22, 2024",
    amount: "$199.99",
  },
  {
    id: "ORD-7349",
    customer: {
      name: "Emily Wilson",
      email: "emily@example.com",
      avatar: "EW",
    },
    status: "pending",
    product: "Bluetooth Speaker",
    date: "Mar 21, 2024",
    amount: "$129.99",
  },
  {
    id: "ORD-7348",
    customer: {
      name: "David Clark",
      email: "david@example.com",
      avatar: "DC",
    },
    status: "cancelled",
    product: "Laptop Sleeve",
    date: "Mar 20, 2024",
    amount: "$29.99",
  },
]

const RecentOrders = () => {
  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">Recent Orders</h3>
        <button className="view-all-btn">View All</button>
      </div>

      <div className="card-content">
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td>{order.id}</td>
                  <td>
                    <div className="customer-cell">
                      <img
                        src={`https://ui-avatars.com/api/?name=${order.customer.name.replace(" ", "+")}&size=32&background=random`}
                        alt={order.customer.name}
                        className="customer-avatar"
                      />
                      <div className="customer-info">
                        <div className="customer-name">{order.customer.name}</div>
                        <div className="customer-email">{order.customer.email}</div>
                      </div>
                    </div>
                  </td>
                  <td>{order.product}</td>
                  <td>{order.date}</td>
                  <td>{order.amount}</td>
                  <td>
                    <span className={`status-badge ${order.status}`}>{order.status}</span>
                  </td>
                  <td>
                    <button className="action-btn">⋮</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default RecentOrders
