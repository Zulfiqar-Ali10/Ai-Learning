"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail, Gift } from 'lucide-react'

const Newsletter = () => {
  const [email, setEmail] = useState("")
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubscribed(true)
      setTimeout(() => {
        setIsSubscribed(false)
        setEmail("")
      }, 3000)
    }
  }

  return (
    <section className="py-20 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-20 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-40 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Header */}
          <div className="mb-12 animate-fade-in-up">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <Mail className="w-10 h-10 text-white" />
              </div>
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
              Stay in the Loop
            </h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Subscribe to our newsletter and get exclusive offers, style tips, and early access to new collections
            </p>
          </div>

          {/* Benefits */}
          <div className="grid md:grid-cols-3 gap-6 mb-12 animate-fade-in-up animation-delay-200">
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6 border border-white border-opacity-20">
              <Gift className="w-8 h-8 text-white mb-3 mx-auto" />
              <h3 className="text-lg font-semibold text-white mb-2">Exclusive Offers</h3>
              <p className="text-blue-100 text-sm">Get 20% off your first order</p>
            </div>
            
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6 border border-white border-opacity-20">
              <Mail className="w-8 h-8 text-white mb-3 mx-auto" />
              <h3 className="text-lg font-semibold text-white mb-2">Style Tips</h3>
              <p className="text-blue-100 text-sm">Weekly fashion insights</p>
            </div>
            
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6 border border-white border-opacity-20">
              <Gift className="w-8 h-8 text-white mb-3 mx-auto" />
              <h3 className="text-lg font-semibold text-white mb-2">Early Access</h3>
              <p className="text-blue-100 text-sm">Shop new arrivals first</p>
            </div>
          </div>

          {/* Newsletter Form */}
          <div className="animate-fade-in-up animation-delay-400">
            {!isSubscribed ? (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <Input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-6 py-4 rounded-full border-0 bg-white bg-opacity-20 backdrop-blur-sm text-white placeholder-blue-200 focus:bg-opacity-30 transition-all duration-300"
                  required
                />
                <Button
                  type="submit"
                  size="lg"
                  className="px-8 py-4 bg-white text-blue-600 hover:bg-blue-50 rounded-full font-semibold transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  Subscribe
                </Button>
              </form>
            ) : (
              <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-8 max-w-md mx-auto border border-white border-opacity-20 animate-bounce-in">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Welcome Aboard!</h3>
                <p className="text-blue-100">Check your email for your exclusive 20% off coupon</p>
              </div>
            )}
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 flex flex-wrap justify-center items-center gap-8 opacity-70 animate-fade-in-up animation-delay-600">
            <div className="text-blue-100 text-sm">
              <strong>50,000+</strong> subscribers
            </div>
            <div className="w-1 h-1 bg-blue-200 rounded-full"></div>
            <div className="text-blue-100 text-sm">
              No spam, unsubscribe anytime
            </div>
            <div className="w-1 h-1 bg-blue-200 rounded-full"></div>
            <div className="text-blue-100 text-sm">
              Weekly updates only
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Newsletter
