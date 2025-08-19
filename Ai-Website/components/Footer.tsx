"use client"

import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Company Info */}
          <div className="space-y-6 animate-fade-in-up">
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                StyleHub
              </h3>
              <p className="text-gray-400 mt-4 leading-relaxed">
                Your ultimate destination for premium fashion. We bring you the latest trends and timeless classics at unbeatable prices.
              </p>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-400 hover:text-white transition-colors duration-300">
                <MapPin className="w-5 h-5 text-blue-400" />
                <span>123 Fashion Street, New York, NY 10001</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400 hover:text-white transition-colors duration-300">
                <Phone className="w-5 h-5 text-blue-400" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400 hover:text-white transition-colors duration-300">
                <Mail className="w-5 h-5 text-blue-400" />
                <span>info@stylehub.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="animate-fade-in-up animation-delay-200">
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {['About Us', 'Contact', 'Size Guide', 'Shipping Info', 'Returns', 'FAQ'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-white hover:translate-x-2 transform transition-all duration-300 inline-block">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="animate-fade-in-up animation-delay-400">
            <h4 className="text-lg font-semibold mb-6">Categories</h4>
            <ul className="space-y-3">
              {['Men\'s Fashion', 'Women\'s Fashion', 'Kids Collection', 'Accessories', 'Shoes', 'Sale'].map((category) => (
                <li key={category}>
                  <a href="#" className="text-gray-400 hover:text-white hover:translate-x-2 transform transition-all duration-300 inline-block">
                    {category}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Newsletter */}
          <div className="animate-fade-in-up animation-delay-600">
            <h4 className="text-lg font-semibold mb-6">Connect With Us</h4>
            
            {/* Social Links */}
            <div className="flex space-x-4 mb-6">
              {[
                { icon: Facebook, color: 'hover:text-blue-500' },
                { icon: Twitter, color: 'hover:text-blue-400' },
                { icon: Instagram, color: 'hover:text-pink-500' },
                { icon: Youtube, color: 'hover:text-red-500' }
              ].map(({ icon: Icon, color }, index) => (
                <a
                  key={index}
                  href="#"
                  className={`w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 ${color} hover:bg-gray-700 transform hover:scale-110 transition-all duration-300`}
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>

            {/* App Download */}
            <div className="space-y-3">
              <p className="text-gray-400 text-sm">Download Our App</p>
              <div className="space-y-2">
                <a href="#" className="flex items-center space-x-3 bg-gray-800 rounded-lg p-3 hover:bg-gray-700 transition-colors duration-300 group">
                  <div className="text-2xl">📱</div>
                  <div>
                    <div className="text-xs text-gray-400">Download on the</div>
                    <div className="text-sm font-semibold group-hover:text-blue-400 transition-colors duration-300">App Store</div>
                  </div>
                </a>
                <a href="#" className="flex items-center space-x-3 bg-gray-800 rounded-lg p-3 hover:bg-gray-700 transition-colors duration-300 group">
                  <div className="text-2xl">🤖</div>
                  <div>
                    <div className="text-xs text-gray-400">Get it on</div>
                    <div className="text-sm font-semibold group-hover:text-green-400 transition-colors duration-300">Google Play</div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © {currentYear} StyleHub. All rights reserved.
            </div>
            
            <div className="flex flex-wrap justify-center space-x-6 text-sm">
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((link) => (
                <a key={link} href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
                  {link}
                </a>
              ))}
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="text-gray-400 text-sm">We Accept:</span>
              <div className="flex space-x-2">
                {['💳', '💳', '💳', '💳'].map((icon, index) => (
                  <div key={index} className="w-8 h-6 bg-gray-800 rounded flex items-center justify-center text-xs">
                    {icon}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
