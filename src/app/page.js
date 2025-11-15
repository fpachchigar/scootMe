'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Zap, Shield, CreditCard, Brain, QrCode } from 'lucide-react'
import { useRouter } from 'next/navigation'
import ScooterMap from '@/components/ScooterMap'
import FeatureCard from '@/components/FeatureCard'

export default function HomePage() {
  const [nearbyScooters, setNearbyScooters] = useState(12)
  const router = useRouter()

  useEffect(() => {
    // Simulate real-time scooter count updates
    const interval = setInterval(() => {
      setNearbyScooters(prev => prev + Math.floor(Math.random() * 3) - 1)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const features = [
    {
      icon: <QrCode className="w-8 h-8" />,
      title: "Quick QR Unlock",
      description: "Scan any scooter's QR code to unlock instantly"
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: "AI Smart Parking",
      description: "AI-powered parking detection and optimization"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Safety First",
      description: "Speed monitoring, helmet detection, emergency features"
    },
    {
      icon: <CreditCard className="w-8 h-8" />,
      title: "Secure Payments",
      description: "Stripe-powered secure payment processing"
    },
    {
      icon: <MapPin className="w-8 h-8" />,
      title: "Real-time Tracking",
      description: "GPS tracking and live ride monitoring"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Battery Status",
      description: "Real-time battery levels and range estimates"
    }
  ]

  const handleFindScooters = () => {
    router.push('/map')
  }

  const handleLearnMore = () => {
    // Scroll to features section
    document.getElementById('features-section')?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleDownloadApp = () => {
    alert('App download would redirect to App Store/Play Store in a real implementation')
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-700 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl lg:text-6xl font-bold mb-6">
                Smart Scooter Sharing
                <span className="block text-scooter-green">Made Simple</span>
              </h1>
              <p className="text-xl mb-8 text-blue-100">
                Experience the future of urban mobility with AI-powered parking, 
                advanced safety features, and seamless payments.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={handleFindScooters}
                  className="btn-primary bg-scooter-green hover:bg-green-600 text-lg py-3 px-8"
                >
                  Find Scooters Near You
                </button>
                <button 
                  onClick={handleLearnMore}
                  className="btn-secondary bg-white/20 hover:bg-white/30 text-white border border-white/30"
                >
                  Learn More
                </button>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-center"
            >
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
                <div className="text-4xl font-bold text-scooter-green mb-2">
                  {nearbyScooters}
                </div>
                <div className="text-lg">Scooters Available Nearby</div>
                <div className="mt-4 flex justify-center">
                  <div className="animate-bounce-slow">
                    🛴
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features-section" className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Choose ScootMe?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Advanced technology meets sustainable transportation for the perfect urban mobility solution
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <FeatureCard {...feature} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Find Scooters Around You
            </h2>
            <p className="text-xl text-gray-600">
              Real-time scooter locations with AI-optimized parking spots
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <ScooterMap />
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold mb-6">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Join thousands of riders who have already discovered the convenience 
              of smart scooter sharing with ScootMe.
            </p>
            <button 
              onClick={handleDownloadApp}
              className="btn-primary bg-scooter-green hover:bg-green-600 text-lg py-3 px-8"
            >
              Download the App
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}