"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight } from 'lucide-react'

const Categories = () => {
  const [hoveredCategory, setHoveredCategory] = useState<number | null>(null)

  const categories = [
    {
      id: 1,
      name: "Men's Fashion",
      description: "Discover premium men's clothing",
      image: "/designer-denim-jacket.png",
      itemCount: "250+ Items",
      color: "from-blue-600 to-indigo-600"
    },
    {
      id: 2,
      name: "Women's Fashion",
      description: "Elegant women's collection",
      image: "/elegant-female-model-fashion.png",
      itemCount: "350+ Items",
      color: "from-pink-600 to-rose-600"
    },
    {
      id: 3,
      name: "Kids Collection",
      description: "Comfortable kids wear",
      image: "/colorful-kids-fashion.png",
      itemCount: "180+ Items",
      color: "from-green-600 to-emerald-600"
    },
    {
      id: 4,
      name: "Accessories",
      description: "Complete your look",
      image: "/stylish-fashion-accessories.png",
      itemCount: "120+ Items",
      color: "from-purple-600 to-violet-600"
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Shop by <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Category</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore our carefully curated collections designed for every style and occasion
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category, index) => (
            <div
              key={category.id}
              className="group relative overflow-hidden rounded-3xl bg-white shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500 animate-fade-in-up"
              style={{ animationDelay: `${index * 200}ms` }}
              onMouseEnter={() => setHoveredCategory(category.id)}
              onMouseLeave={() => setHoveredCategory(null)}
            >
              {/* Image */}
              <div className="relative h-80 overflow-hidden">
                <img
                  src={category.image || "/placeholder.svg"}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t ${category.color} opacity-0 group-hover:opacity-80 transition-opacity duration-500`}></div>
                
                {/* Floating Badge */}
                <div className="absolute top-4 right-4 bg-white rounded-full px-3 py-1 text-sm font-medium text-gray-900 shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  {category.itemCount}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-white transition-colors duration-300">
                  {category.name}
                </h3>
                <p className="text-gray-600 mb-4 group-hover:text-gray-200 transition-colors duration-300">
                  {category.description}
                </p>
                
                <Button 
                  variant="ghost" 
                  className={`w-full justify-between p-0 h-auto text-left hover:bg-transparent ${
                    hoveredCategory === category.id ? 'text-white' : 'text-blue-600'
                  } transition-colors duration-300`}
                >
                  <span className="font-medium">Shop Now</span>
                  <ArrowRight className={`w-4 h-4 transform ${
                    hoveredCategory === category.id ? 'translate-x-2' : ''
                  } transition-transform duration-300`} />
                </Button>
              </div>

              {/* Background Decoration */}
              <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 -z-10`}></div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16 animate-fade-in-up animation-delay-800">
          <Button size="lg" variant="outline" className="px-8 py-4 rounded-full border-2 hover:bg-gray-50 transform hover:scale-105 transition-all duration-300">
            View All Categories
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  )
}

export default Categories
