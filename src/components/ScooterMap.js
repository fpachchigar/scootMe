'use client'

import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Battery, Search, Loader, Navigation, Brain } from 'lucide-react'

export default function ScooterMap({ height = 400 }) {
  const mapRef = useRef(null)
  const [isLoaded, setIsLoaded] = useState(false)
  const [scooters, setScooters] = useState([])
  const [selectedScooter, setSelectedScooter] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [isSearching, setIsSearching] = useState(false)

  // New Zealand scooter locations
  const nzScooters = [
    { id: 'SC-AKL001', location: { lat: -36.8485, lng: 174.7633 }, battery: 87, status: 'available', distance: 0.3, model: 'ScootMe Pro', city: 'Auckland CBD' },
    { id: 'SC-AKL002', location: { lat: -36.8666, lng: 174.7667 }, battery: 65, status: 'available', distance: 0.7, model: 'ScootMe Standard', city: 'Newmarket' },
    { id: 'SC-AKL003', location: { lat: -36.8415, lng: 174.7683 }, battery: 92, status: 'in-use', distance: 0.5, model: 'ScootMe Pro', city: 'Viaduct' },
    { id: 'SC-WLG001', location: { lat: -41.2865, lng: 174.7762 }, battery: 78, status: 'available', distance: 1.2, model: 'ScootMe Standard', city: 'Wellington CBD' },
    { id: 'SC-WLG002', location: { lat: -41.2924, lng: 174.7787 }, battery: 45, status: 'low-battery', distance: 0.8, model: 'ScootMe Pro', city: 'Te Aro' },
    { id: 'SC-CHC001', location: { lat: -43.5321, lng: 172.6362 }, battery: 89, status: 'available', distance: 0.4, model: 'ScootMe Pro', city: 'Christchurch Central' },
    { id: 'SC-CHC002', location: { lat: -43.5280, lng: 172.6397 }, battery: 72, status: 'available', distance: 0.9, model: 'ScootMe Standard', city: 'Riccarton' },
    { id: 'SC-DUN001', location: { lat: -45.8788, lng: 170.5028 }, battery: 91, status: 'available', distance: 0.6, model: 'ScootMe Pro', city: 'Dunedin Central' },
    { id: 'SC-HAM001', location: { lat: -37.7870, lng: 175.2793 }, battery: 56, status: 'available', distance: 1.1, model: 'ScootMe Standard', city: 'Hamilton Central' },
    { id: 'SC-TGA001', location: { lat: -37.6878, lng: 176.1651 }, battery: 83, status: 'available', distance: 0.7, model: 'ScootMe Pro', city: 'Tauranga CBD' }
  ]

  useEffect(() => {
    setScooters(nzScooters)
    // Simulate map loading
    setTimeout(() => setIsLoaded(true), 1000)
  }, [])

  const handleSearch = () => {
    if (!searchQuery.trim()) return
    setIsSearching(true)
    
    // Simulate search
    setTimeout(() => {
      const filtered = nzScooters.filter(scooter => 
        scooter.city.toLowerCase().includes(searchQuery.toLowerCase())
      )
      setScooters(filtered)
      setIsSearching(false)
      if (filtered.length === 0) {
        alert('No scooters found in that location. Try Auckland, Wellington, or Christchurch.')
        setScooters(nzScooters)
      }
    }, 500)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'available': return 'bg-green-500'
      case 'in-use': return 'bg-orange-500' 
      case 'low-battery': return 'bg-red-500'
      default: return 'bg-gray-500'
    }
  }

  const getBatteryColor = (battery) => {
    if (battery > 60) return 'text-green-600'
    if (battery > 30) return 'text-yellow-600'
    return 'text-red-600'
  }

  const handleReserveScooter = (scooterId) => {
    alert(`Scooter ${scooterId} reserved successfully!`)
    setSelectedScooter(null)
  }

  const handleGetDirections = (scooter) => {
    const directionsUrl = `https://www.google.com/maps/dir/-36.8485,174.7633/${scooter.location.lat},${scooter.location.lng}`
    window.open(directionsUrl, '_blank')
  }

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      {/* Search Bar */}
      <div className="p-4 border-b bg-gray-50">
        <div className="flex space-x-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search locations in New Zealand (Auckland, Wellington, Christchurch)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <button
            onClick={handleSearch}
            disabled={isSearching || !searchQuery.trim()}
            className="btn-primary bg-scooter-green hover:bg-green-600 disabled:opacity-50 flex items-center space-x-2"
          >
            {isSearching ? <Loader className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
            <span>Search</span>
          </button>
        </div>
      </div>

      {/* Map Container - Interactive Map Placeholder */}
      <div 
        ref={mapRef} 
        style={{ height: `${height}px` }}
        className="w-full bg-gradient-to-br from-blue-100 to-green-100 relative overflow-hidden"
      >
        {!isLoaded ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <Loader className="w-8 h-8 animate-spin text-primary-600 mx-auto mb-2" />
              <div className="text-gray-600">Loading New Zealand Map...</div>
            </div>
          </div>
        ) : (
          <div className="absolute inset-0 p-4">
            {/* Interactive Map Background */}
            <div className="w-full h-full bg-blue-50 rounded-lg border-2 border-blue-200 relative overflow-hidden">
              {/* New Zealand Map Outline */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-6xl opacity-20">🗺️</div>
              </div>
              
              {/* Scooter Markers */}
              <div className="absolute inset-0">
                {scooters.map((scooter, index) => (
                  <button
                    key={scooter.id}
                    onClick={() => setSelectedScooter(scooter)}
                    className={`absolute w-8 h-8 ${getStatusColor(scooter.status)} rounded-full flex items-center justify-center text-white font-bold text-xs hover:scale-110 transition-transform shadow-lg border-2 border-white`}
                    style={{
                      left: `${20 + (index % 3) * 25}%`,
                      top: `${20 + Math.floor(index / 3) * 20}%`,
                    }}
                    title={`${scooter.city} - ${scooter.battery}%`}
                  >
                    🛴
                  </button>
                ))}
              </div>

              {/* City Labels */}
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-2 text-xs">
                <div className="font-semibold text-gray-700">New Zealand Scooter Network</div>
                <div className="text-gray-500">{scooters.length} scooters available</div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="p-4 border-t">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900">New Zealand Scooter Network</h3>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Brain className="w-4 h-4 text-blue-600" />
            <span>AI Optimized</span>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span>Available ({scooters.filter(s => s.status === 'available').length})</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
            <span>In Use ({scooters.filter(s => s.status === 'in-use').length})</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span>Low Battery ({scooters.filter(s => s.status === 'low-battery').length})</span>
          </div>
        </div>
      </div>

      {/* Selected Scooter Info */}
      {selectedScooter && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 bg-gray-50 border-t"
        >
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-semibold text-gray-900">
              Scooter {selectedScooter.id}
            </h4>
            <button
              onClick={() => setSelectedScooter(null)}
              className="text-gray-400 hover:text-gray-600 text-xl"
            >
              ×
            </button>
          </div>
          
          <div className="grid grid-cols-2 gap-4 text-sm mb-4">
            <div>
              <div className="text-gray-600">Location</div>
              <div className="font-semibold">{selectedScooter.city}</div>
            </div>
            <div>
              <div className="text-gray-600">Battery</div>
              <div className={`font-semibold ${getBatteryColor(selectedScooter.battery)}`}>
                {selectedScooter.battery}%
              </div>
            </div>
            <div>
              <div className="text-gray-600">Distance</div>
              <div className="font-semibold">{selectedScooter.distance} km</div>
            </div>
            <div>
              <div className="text-gray-600">Model</div>
              <div className="font-semibold">{selectedScooter.model}</div>
            </div>
          </div>
          
          {selectedScooter.status === 'available' && (
            <div className="flex space-x-2">
              <button 
                onClick={() => handleReserveScooter(selectedScooter.id)}
                className="flex-1 btn-primary bg-scooter-green hover:bg-green-600"
              >
                Reserve Scooter
              </button>
              <button 
                onClick={() => handleGetDirections(selectedScooter)}
                className="btn-secondary flex items-center space-x-1"
              >
                <Navigation className="w-4 h-4" />
                <span>Directions</span>
              </button>
            </div>
          )}
        </motion.div>
      )}
    </div>
  )
}