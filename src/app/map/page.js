'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Filter, MapPin, Battery, Zap, Navigation, Search } from 'lucide-react'
import ScooterMap from '@/components/ScooterMap'

export default function MapPage() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [showFilters, setShowFilters] = useState(false)

  const filters = [
    { id: 'all', label: 'All Scooters', count: 47 },
    { id: 'available', label: 'Available', count: 32 },
    { id: 'high-battery', label: 'High Battery (80%+)', count: 18 },
    { id: 'nearby', label: 'Within 1km', count: 12 },
  ]

  const handleFilterClick = (filterId) => {
    setActiveFilter(filterId)
    // In a real app, this would filter the scooters displayed on the map
    console.log(`Filtering by: ${filterId}`)
  }

  const handleLocationSearch = () => {
    // This would integrate with the map's search functionality
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        console.log('User location:', position.coords)
        alert('Finding scooters near your location...')
      })
    } else {
      alert('Location access is required to find nearby scooters')
    }
  }

  return (
    <div className="min-h-screen pt-16 bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Find Scooters in New Zealand
          </h1>
          <p className="text-xl text-gray-600">
            Discover available scooters across Auckland, Wellington, Christchurch, and more
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-8"
        >
          <div className="flex flex-wrap items-center gap-4 mb-4">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="btn-secondary flex items-center space-x-2"
            >
              <Filter className="w-4 h-4" />
              <span>Filters</span>
            </button>
            
            <button
              onClick={handleLocationSearch}
              className="btn-primary bg-scooter-green hover:bg-green-600 flex items-center space-x-2"
            >
              <Navigation className="w-4 h-4" />
              <span>Find Near Me</span>
            </button>
          </div>

          {/* Filter Options */}
          <div className={`grid grid-cols-2 md:grid-cols-4 gap-4 transition-all duration-300 ${showFilters ? 'opacity-100 max-h-20' : 'opacity-0 max-h-0 overflow-hidden'}`}>
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => handleFilterClick(filter.id)}
                className={`p-3 rounded-lg border text-left transition-colors ${
                  activeFilter === filter.id
                    ? 'border-primary-500 bg-primary-50 text-primary-700'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className="font-medium">{filter.label}</div>
                <div className="text-sm text-gray-500">{filter.count} scooters</div>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Map */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8"
        >
          <ScooterMap height={600} />
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid md:grid-cols-4 gap-6"
        >
          <div className="card text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">47</div>
            <div className="text-gray-600">Total Scooters</div>
          </div>
          <div className="card text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">32</div>
            <div className="text-gray-600">Available Now</div>
          </div>
          <div className="card text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">5</div>
            <div className="text-gray-600">Cities Covered</div>
          </div>
          <div className="card text-center">
            <div className="text-3xl font-bold text-orange-600 mb-2">12</div>
            <div className="text-gray-600">AI Parking Zones</div>
          </div>
        </motion.div>

        {/* Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 card"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Tips for Finding Scooters</h3>
          <div className="grid md:grid-cols-3 gap-6 text-sm">
            <div className="flex items-start space-x-3">
              <Search className="w-5 h-5 text-blue-600 mt-0.5" />
              <div>
                <div className="font-medium">Use Search</div>
                <div className="text-gray-600">Search for specific locations in New Zealand</div>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Battery className="w-5 h-5 text-green-600 mt-0.5" />
              <div>
                <div className="font-medium">Check Battery</div>
                <div className="text-gray-600">Choose scooters with 60%+ battery for longer rides</div>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-purple-600 mt-0.5" />
              <div>
                <div className="font-medium">AI Parking</div>
                <div className="text-gray-600">Look for blue zones - they're AI-optimized parking spots</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}