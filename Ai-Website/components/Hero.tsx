"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ShoppingBag, Star, ArrowRight } from 'lucide-react'

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  
  const slides = [
    {
      title: "Summer Collection 2024",
      subtitle: "Discover the latest trends",
      description: "Elevate your style with our premium summer collection featuring breathable fabrics and contemporary designs.",
      image: "/summer-fashion-model.png",
      color: "from-blue-600 to-purple-600"
    },
    {
      title: "Premium Denim",
      subtitle: "Crafted for comfort",
      description: "Experience the perfect blend of style and comfort with our premium denim collection.",
      image: "/premium-denim-model.png",
      color: "from-indigo-600 to-blue-600"
    },
    {
      title: "Elegant Formal Wear",
      subtitle: "Professional excellence",
      description: "Make a statement with our sophisticated formal wear collection designed for the modern professional.",
      image: "/elegant-formal-business-attire.png",
      color: "from-gray-800 to-gray-600"
    }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [slides.length])

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-gray-50 to-white">
      {/* Background Animation */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-40 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Content */}
          <div className="space-y-8 animate-fade-in-up">
            <div className="flex items-center space-x-2 text-sm font-medium text-blue-600 animate-fade-in-up animation-delay-200">
              <Star className="w-4 h-4 fill-current" />
              <span>Rated #1 Fashion Brand</span>
            </div>
            
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 leading-tight animate-fade-in-up animation-delay-400">
                {slides[currentSlide].title.split(' ').map((word, index) => (
                  <span key={index} className={`inline-block ${index === slides[currentSlide].title.split(' ').length - 1 ? 'bg-gradient-to-r ' + slides[currentSlide].color + ' bg-clip-text text-transparent' : ''}`}>
                    {word}{' '}
                  </span>
                ))}
              </h1>
              
              <p className="text-xl text-gray-600 animate-fade-in-up animation-delay-600">
                {slides[currentSlide].subtitle}
              </p>
              
              <p className="text-lg text-gray-500 max-w-lg animate-fade-in-up animation-delay-800">
                {slides[currentSlide].description}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up animation-delay-1000">
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-full transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
                <ShoppingBag className="w-5 h-5 mr-2" />
                Shop Now
              </Button>
              
              <Button variant="outline" size="lg" className="px-8 py-4 rounded-full border-2 hover:bg-gray-50 transform hover:scale-105 transition-all duration-300">
                View Collection
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>

            {/* Stats */}
            <div className="flex space-x-8 pt-8 animate-fade-in-up animation-delay-1200">
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900">50K+</div>
                <div className="text-sm text-gray-500">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900">1000+</div>
                <div className="text-sm text-gray-500">Products</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900">4.9</div>
                <div className="text-sm text-gray-500">Rating</div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative animate-fade-in-right">
            <div className="relative z-10 transform hover:scale-105 transition-transform duration-700">
              <img
                src={slides[currentSlide].image || "/placeholder.svg"}
                alt={slides[currentSlide].title}
                className="w-full h-[600px] object-cover rounded-3xl shadow-2xl"
              />
              
              {/* Floating Elements */}
              <div className="absolute -top-6 -right-6 bg-white rounded-2xl p-4 shadow-lg animate-float">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium">In Stock</span>
                </div>
              </div>
              
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-lg animate-float animation-delay-1000">
                <div className="flex items-center space-x-2">
                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  <span className="text-sm font-medium">4.9 Rating</span>
                </div>
              </div>
            </div>

            {/* Background Decoration */}
            <div className={`absolute inset-0 bg-gradient-to-br ${slides[currentSlide].color} rounded-3xl transform rotate-6 scale-105 opacity-20 -z-10`}></div>
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="flex justify-center space-x-2 mt-12">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide ? 'bg-blue-600 w-8' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero
