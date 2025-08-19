"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Heart, ShoppingCart, Star, Eye } from 'lucide-react'

const FeaturedProducts = () => {
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null)

  const products = [
    {
      id: 1,
      name: "Premium Cotton T-Shirt",
      price: 29.99,
      originalPrice: 39.99,
      rating: 4.8,
      reviews: 124,
      image: "/premium-cotton-tshirt.png",
      hoverImage: "/premium-cotton-tshirt-back-view.png",
      badge: "Best Seller",
      colors: ["#000000", "#FFFFFF", "#3B82F6", "#EF4444"]
    },
    {
      id: 2,
      name: "Designer Denim Jacket",
      price: 89.99,
      originalPrice: 120.00,
      rating: 4.9,
      reviews: 89,
      image: "/designer-denim-jacket.png",
      hoverImage: "/placeholder.svg?height=400&width=300",
      badge: "25% Off",
      colors: ["#1E40AF", "#374151", "#000000"]
    },
    {
      id: 3,
      name: "Elegant Summer Dress",
      price: 79.99,
      originalPrice: 99.99,
      rating: 4.7,
      reviews: 156,
      image: "/premium-cotton-tshirt.png",
      hoverImage: "/placeholder.svg?height=400&width=300",
      badge: "New Arrival",
      colors: ["#F59E0B", "#EF4444", "#10B981", "#8B5CF6"]
    },
    {
      id: 4,
      name: "Classic Sneakers",
      price: 119.99,
      originalPrice: 149.99,
      rating: 4.6,
      reviews: 203,
      image: "/premium-cotton-tshirt.png",
      hoverImage: "/placeholder.svg?height=400&width=300",
      badge: "Limited Edition",
      colors: ["#FFFFFF", "#000000", "#EF4444", "#3B82F6"]
    },
    {
      id: 5,
      name: "Luxury Handbag",
      price: 199.99,
      originalPrice: 249.99,
      rating: 4.9,
      reviews: 78,
      image: "/designer-denim-jacket.png",
      hoverImage: "/placeholder.svg?height=400&width=300",
      badge: "Premium",
      colors: ["#000000", "#8B4513", "#DC2626", "#1F2937"]
    },
    {
      id: 6,
      name: "Casual Chinos",
      price: 59.99,
      originalPrice: 79.99,
      rating: 4.5,
      reviews: 167,
      image: "/premium-cotton-tshirt.png",
      hoverImage: "/placeholder.svg?height=400&width=300",
      badge: "Trending",
      colors: ["#8B4513", "#374151", "#059669", "#1E40AF"]
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Featured <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Products</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our handpicked selection of trending items loved by our customers
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500 overflow-hidden animate-fade-in-up"
              style={{ animationDelay: `${index * 150}ms` }}
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              {/* Badge */}
              <div className="absolute top-4 left-4 z-20">
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-3 py-1 rounded-full text-sm font-medium shadow-lg">
                  {product.badge}
                </span>
              </div>

              {/* Wishlist Button */}
              <button className="absolute top-4 right-4 z-20 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:bg-red-50">
                <Heart className="w-5 h-5 text-gray-600 hover:text-red-500 transition-colors duration-200" />
              </button>

              {/* Image */}
              <div className="relative h-80 overflow-hidden">
                <img
                  src={hoveredProduct === product.id ? product.hoverImage : product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700"
                />
                
                {/* Quick Actions */}
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                  <div className="flex space-x-3 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-blue-50 transform hover:scale-110 transition-all duration-200">
                      <Eye className="w-5 h-5 text-gray-700" />
                    </button>
                    <button className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center shadow-lg hover:bg-blue-700 transform hover:scale-110 transition-all duration-200">
                      <ShoppingCart className="w-5 h-5 text-white" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Rating */}
                <div className="flex items-center space-x-2 mb-2">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(product.rating)
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">({product.reviews})</span>
                </div>

                {/* Product Name */}
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">
                  {product.name}
                </h3>

                {/* Colors */}
                <div className="flex items-center space-x-2 mb-4">
                  {product.colors.map((color, colorIndex) => (
                    <button
                      key={colorIndex}
                      className="w-6 h-6 rounded-full border-2 border-gray-200 hover:border-gray-400 transition-colors duration-200"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>

                {/* Price */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-gray-900">${product.price}</span>
                    <span className="text-lg text-gray-500 line-through">${product.originalPrice}</span>
                  </div>
                  <div className="text-sm text-green-600 font-medium">
                    Save ${(product.originalPrice - product.price).toFixed(2)}
                  </div>
                </div>

                {/* Add to Cart Button */}
                <Button className="w-full mt-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-full transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Add to Cart
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-16 animate-fade-in-up animation-delay-1000">
          <Button size="lg" variant="outline" className="px-8 py-4 rounded-full border-2 hover:bg-gray-50 transform hover:scale-105 transition-all duration-300">
            Load More Products
          </Button>
        </div>
      </div>
    </section>
  )
}

export default FeaturedProducts


