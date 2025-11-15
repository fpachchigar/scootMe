'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Menu, X, User, MapPin, CreditCard, Settings } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const router = useRouter()

  const navItems = [
    { href: '/', label: 'Home', icon: <MapPin className="w-4 h-4" /> },
    { href: '/map', label: 'Find Scooters', icon: <MapPin className="w-4 h-4" /> },
    { href: '/rides', label: 'My Rides', icon: <User className="w-4 h-4" /> },
    { href: '/payments', label: 'Payments', icon: <CreditCard className="w-4 h-4" /> },
    { href: '/profile', label: 'Profile', icon: <Settings className="w-4 h-4" /> },
  ]

  const handleNavigation = (href) => {
    router.push(href)
    setIsOpen(false)
  }

  const handleSignIn = () => {
    alert('Sign in functionality would be implemented here with NextAuth.js')
  }

  const handleSignUp = () => {
    alert('Sign up functionality would be implemented here')
  }

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">S</span>
            </div>
            <span className="text-xl font-bold text-gray-900">ScootMe</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => handleNavigation(item.href)}
                className="flex items-center space-x-1 text-gray-600 hover:text-primary-600 transition-colors duration-200"
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <button 
              onClick={handleSignIn}
              className="text-gray-600 hover:text-primary-600 transition-colors duration-200"
            >
              Sign In
            </button>
            <button 
              onClick={handleSignUp}
              className="btn-primary"
            >
              Sign Up
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-gray-600 hover:text-primary-600 hover:bg-gray-100 transition-colors duration-200"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden border-t border-gray-200"
            >
              <div className="py-4 space-y-2">
                {navItems.map((item) => (
                  <button
                    key={item.href}
                    onClick={() => handleNavigation(item.href)}
                    className="w-full flex items-center space-x-2 p-3 rounded-lg text-gray-600 hover:text-primary-600 hover:bg-gray-100 transition-colors duration-200"
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </button>
                ))}
                <div className="pt-4 border-t border-gray-200 space-y-2">
                  <button 
                    onClick={handleSignIn}
                    className="w-full text-left p-3 text-gray-600 hover:text-primary-600 transition-colors duration-200"
                  >
                    Sign In
                  </button>
                  <button 
                    onClick={handleSignUp}
                    className="w-full btn-primary"
                  >
                    Sign Up
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  )
}