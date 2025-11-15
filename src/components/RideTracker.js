'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Clock, MapPin, Battery, Gauge, DollarSign, Navigation } from 'lucide-react'

export default function RideTracker({ ride, onUpdate }) {
  const [elapsedTime, setElapsedTime] = useState(0)
  const [currentSpeed, setCurrentSpeed] = useState(0)
  const [distance, setDistance] = useState(0)
  const [estimatedCost, setEstimatedCost] = useState(0)

  useEffect(() => {
    // Update elapsed time every second
    const timeInterval = setInterval(() => {
      const elapsed = Math.floor((new Date() - ride.startTime) / 1000)
      setElapsedTime(elapsed)
    }, 1000)

    // Simulate ride data updates
    const rideInterval = setInterval(() => {
      // Simulate speed changes
      const newSpeed = Math.max(0, Math.min(20, currentSpeed + (Math.random() - 0.5) * 4))
      setCurrentSpeed(newSpeed)

      // Update distance based on speed
      const newDistance = distance + (newSpeed * (2 / 3600)) // Convert mph to miles per 2-second interval
      setDistance(newDistance)

      // Calculate estimated cost ($2.50 base + $0.35/minute + $1.50/mile)
      const minutes = Math.floor(elapsedTime / 60)
      const cost = 2.50 + (minutes * 0.35) + (newDistance * 1.50)
      setEstimatedCost(cost)

      // Update ride object
      onUpdate({
        ...ride,
        currentSpeed: newSpeed,
        distance: newDistance,
        battery: Math.max(20, ride.battery - 0.1), // Simulate battery drain
        safetyScore: Math.max(70, ride.safetyScore - (newSpeed > 15 ? 1 : 0))
      })
    }, 2000)

    return () => {
      clearInterval(timeInterval)
      clearInterval(rideInterval)
    }
  }, [elapsedTime, currentSpeed, distance, ride, onUpdate])

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const getSpeedColor = (speed) => {
    if (speed < 5) return 'text-gray-600'
    if (speed < 12) return 'text-green-600'
    if (speed < 16) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getBatteryColor = (battery) => {
    if (battery > 60) return 'text-green-600'
    if (battery > 30) return 'text-yellow-600'
    return 'text-red-600'
  }

  return (
    <div className="space-y-6">
      {/* Main Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Elapsed Time */}
        <div className="text-center p-4 bg-gray-50 rounded-lg">
          <Clock className="w-6 h-6 text-gray-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-gray-900">{formatTime(elapsedTime)}</div>
          <div className="text-sm text-gray-600">Duration</div>
        </div>

        {/* Current Speed */}
        <div className="text-center p-4 bg-gray-50 rounded-lg">
          <Gauge className="w-6 h-6 text-gray-600 mx-auto mb-2" />
          <div className={`text-2xl font-bold ${getSpeedColor(currentSpeed)}`}>
            {currentSpeed.toFixed(1)}
          </div>
          <div className="text-sm text-gray-600">mph</div>
        </div>

        {/* Distance */}
        <div className="text-center p-4 bg-gray-50 rounded-lg">
          <MapPin className="w-6 h-6 text-gray-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-gray-900">{distance.toFixed(2)}</div>
          <div className="text-sm text-gray-600">miles</div>
        </div>

        {/* Estimated Cost */}
        <div className="text-center p-4 bg-gray-50 rounded-lg">
          <DollarSign className="w-6 h-6 text-gray-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-gray-900">${estimatedCost.toFixed(2)}</div>
          <div className="text-sm text-gray-600">Cost</div>
        </div>
      </div>

      {/* Progress Bars */}
      <div className="space-y-4">
        {/* Battery Level */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <Battery className="w-4 h-4 text-gray-600" />
              <span className="text-sm font-medium">Battery Level</span>
            </div>
            <span className={`text-sm font-medium ${getBatteryColor(ride.battery)}`}>
              {ride.battery.toFixed(0)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <motion.div
              initial={{ width: '100%' }}
              animate={{ width: `${ride.battery}%` }}
              transition={{ duration: 0.5 }}
              className={`h-2 rounded-full ${
                ride.battery > 60 ? 'bg-green-500' :
                ride.battery > 30 ? 'bg-yellow-500' : 'bg-red-500'
              }`}
            />
          </div>
        </div>

        {/* Speed Gauge */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <Gauge className="w-4 h-4 text-gray-600" />
              <span className="text-sm font-medium">Speed</span>
            </div>
            <span className="text-sm text-gray-500">Max: 20 mph</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <motion.div
              animate={{ width: `${(currentSpeed / 20) * 100}%` }}
              transition={{ duration: 0.3 }}
              className={`h-2 rounded-full ${getSpeedColor(currentSpeed).replace('text-', 'bg-').replace('600', '500')}`}
            />
          </div>
        </div>
      </div>

      {/* Live Status */}
      <div className="bg-blue-50 rounded-lg p-4">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-blue-700">Live Tracking Active</span>
          </div>
          <div className="flex items-center space-x-1 text-blue-600">
            <Navigation className="w-4 h-4" />
            <span className="text-sm">GPS Connected</span>
          </div>
        </div>
        <div className="mt-2 text-sm text-blue-600">
          Scooter {ride.scooterId} • Safety Score: {ride.safetyScore}%
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        <button className="btn-secondary flex items-center justify-center space-x-2 py-3">
          <MapPin className="w-4 h-4" />
          <span>Find Parking</span>
        </button>
        <button className="btn-secondary flex items-center justify-center space-x-2 py-3">
          <Navigation className="w-4 h-4" />
          <span>Navigation</span>
        </button>
      </div>
    </div>
  )
}