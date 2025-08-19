import "./TopProducts.css"

// Mock data for top products
const products = [
  {
    id: 1,
    name: "Premium Headphones",
    category: "Electronics",
    price: "$299.99",
    sales: 142,
    color: "#2196f3",
  },
  {
    id: 2,
    name: "Smart Watch",
    category: "Wearables",
    price: "$199.99",
    sales: 98,
    color: "#f44336",
  },
  {
    id: 3,
    name: "Bluetooth Speaker",
    category: "Audio",
    price: "$129.99",
    sales: 87,
    color: "#4caf50",
  },
  {
    id: 4,
    name: "Wireless Keyboard",
    category: "Accessories",
    price: "$89.99",
    sales: 76,
    color: "#ffc107",
  },
]

const TopProducts = () => {
  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">Top Products</h3>
        <button className="view-all-btn">View All</button>
      </div>

      <div className="card-content">
        <ul className="product-list">
          {products.map((product) => (
            <li key={product.id} className="product-item">
              <div className="product-icon" style={{ backgroundColor: product.color + "20", color: product.color }}>
                {product.name.charAt(0)}
              </div>
              <div className="product-details">
                <div className="product-name">{product.name}</div>
                <div className="product-category">{product.category}</div>
              </div>
              <div className="product-stats">
                <div className="product-price">{product.price}</div>
                <div className="product-sales">{product.sales} sales</div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default TopProducts
