'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Play, Square, Shield, AlertTriangle, Phone, MapPin, Clock, Battery, Gauge, Camera } from 'lucide-react'
import SafetyMonitor from '@/components/SafetyMonitor'
import RideTracker from '@/components/RideTracker'

export default function RidesPage() {
  const [currentRide, setCurrentRide] = useState(null)
  const [rideHistory, setRideHistory] = useState([])
  const [safetySettings, setSafetySettings] = useState({
    speedLimit: 15,
    helmetDetection: true,
    emergencyContacts: ['John Doe: +1-555-0123'],
    nightMode: true,
    locationSharing: true
  })

  useEffect(() => {
    // Mock ride history
    setRideHistory([
      {
        id: 1,
        scooterId: 'SC-1234',
        startTime: new Date('2024-10-30T14:30:00'),
        endTime: new Date('2024-10-30T14:42:00'),
        duration: 12,
        distance: 1.8,
        cost: 4.75,
        maxSpeed: 14.2,
        avgSpeed: 9.1,
        batteryUsed: 15,
        safetyScore: 95,
        route: [[37.7749, -122.4194], [37.7849, -122.4094]]
      },
      {
        id: 2,
        scooterId: 'SC-0987',
        startTime: new Date('2024-10-28T16:45:00'),
        endTime: new Date('2024-10-28T16:53:00'),
        duration: 8,
        distance: 1.2,
        cost: 3.25,
        maxSpeed: 12.8,
        avgSpeed: 8.7,
        batteryUsed: 12,
        safetyScore: 98,
        route: [[37.7649, -122.4294], [37.7549, -122.4394]]
      }
    ])
  }, [])

  const startRide = () => {
    const newRide = {
      id: Date.now(),
      scooterId: 'SC-5678',
      startTime: new Date(),
      currentSpeed: 0,
      distance: 0,
      battery: 87,
      safetyScore: 100,
      location: [37.7749, -122.4194]
    }
    setCurrentRide(newRide)
  }

  const endRide = () => {
    if (currentRide) {
      const completedRide = {
        ...currentRide,
        endTime: new Date(),
        duration: Math.floor((new Date() - currentRide.startTime) / 1000 / 60),
        cost: Math.round((Math.random() * 5 + 2) * 100) / 100
      }
      setRideHistory(prev => [completedRide, ...prev])
      setCurrentRide(null)
    }
  }

  const getSafetyScoreColor = (score) => {
    if (score >= 90) return 'text-green-600'
    if (score >= 70) return 'text-yellow-600'
    return 'text-red-600'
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
            My Rides & Safety
          </h1>
          <p className="text-xl text-gray-600">
            Track your rides with AI-powered safety monitoring and helmet detection
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Current Ride & Safety */}
          <div className="lg:col-span-2 space-y-8">
            {/* Current Ride or Start Ride */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="card"
            >
              {currentRide ? (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">Current Ride</h2>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-green-600 font-medium">Active</span>
                    </div>
                  </div>

                  <RideTracker ride={currentRide} onUpdate={setCurrentRide} />

                  <div className="flex space-x-4 mt-6">
                    <button
                      onClick={endRide}
                      className="btn-primary bg-red-600 hover:bg-red-700 flex items-center space-x-2"
                    >
                      <Square className="w-4 h-4" />
                      <span>End Ride</span>
                    </button>
                    <button className="btn-secondary flex items-center space-x-2">
                      <Phone className="w-4 h-4" />
                      <span>Emergency</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-scooter-green rounded-full flex items-center justify-center mx-auto mb-4">
                    <Play className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Ready to Ride?</h2>
                  <p className="text-gray-600 mb-6">
                    Start your journey with AI-powered safety monitoring
                  </p>
                  <button
                    onClick={startRide}
                    className="btn-primary bg-scooter-green hover:bg-green-600 text-lg py-3 px-8"
                  >
                    Start Ride
                  </button>
                </div>
              )}
            </motion.div>

            {/* Safety Monitor */}
            {currentRide && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <SafetyMonitor ride={currentRide} settings={safetySettings} />
              </motion.div>
            )}

            {/* Ride History */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="card"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Rides</h2>
              
              <div className="space-y-4">
                {rideHistory.map((ride) => (
                  <div
                    key={ride.id}
                    className="border border-gray-200 rounded-lg p-4 hover:border-primary-300 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="font-semibold text-lg">Scooter {ride.scooterId}</div>
                        <div className="text-sm text-gray-500">
                          {ride.startTime.toLocaleDateString()} at {ride.startTime.toLocaleTimeString()}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-lg">${ride.cost}</div>
                        <div className={`text-sm font-medium ${getSafetyScoreColor(ride.safetyScore)}`}>
                          Safety: {ride.safetyScore}%
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <span>{ride.duration} min</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        <span>{ride.distance} mi</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Gauge className="w-4 h-4 text-gray-400" />
                        <span>{ride.maxSpeed} mph</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Battery className="w-4 h-4 text-gray-400" />
                        <span>{ride.batteryUsed}% used</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column - Safety Settings */}
          <div className="space-y-8">
            {/* Safety Settings */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="card"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Safety Settings</h2>
              
              <div className="space-y-6">
                {/* Speed Limit */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Speed Limit (mph)
                  </label>
                  <input
                    type="range"
                    min="5"
                    max="20"
                    value={safetySettings.speedLimit}
                    onChange={(e) => setSafetySettings(prev => ({ ...prev, speedLimit: parseInt(e.target.value) }))}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>5 mph</span>
                    <span className="font-medium">{safetySettings.speedLimit} mph</span>
                    <span>20 mph</span>
                  </div>
                </div>

                {/* Toggle Settings */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Helmet Detection</div>
                      <div className="text-sm text-gray-500">AI-powered helmet detection</div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={safetySettings.helmetDetection}
                        onChange={(e) => setSafetySettings(prev => ({ ...prev, helmetDetection: e.target.checked }))}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-scooter-green"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Night Mode Safety</div>
                      <div className="text-sm text-gray-500">Enhanced safety during night rides</div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={safetySettings.nightMode}
                        onChange={(e) => setSafetySettings(prev => ({ ...prev, nightMode: e.target.checked }))}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-scooter-green"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Location Sharing</div>
                      <div className="text-sm text-gray-500">Share location with emergency contacts</div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={safetySettings.locationSharing}
                        onChange={(e) => setSafetySettings(prev => ({ ...prev, locationSharing: e.target.checked }))}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-scooter-green"></div>
                    </label>
                  </div>
                </div>

                {/* Emergency Contacts */}
                <div>
                  <div className="font-medium mb-2">Emergency Contacts</div>
                  <div className="space-y-2">
                    {safetySettings.emergencyContacts.map((contact, index) => (
                      <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                        <span className="text-sm">{contact}</span>
                        <button className="text-red-600 hover:text-red-700 text-sm">
                          Remove
                        </button>
                      </div>
                    ))}
                    <button className="w-full text-primary-600 hover:text-primary-700 text-sm font-medium py-2">
                      + Add Contact
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Safety Tips */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="card"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Safety Tips</h3>
              
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <Shield className="w-5 h-5 text-scooter-green mt-0.5" />
                  <div className="text-sm">
                    <div className="font-medium">Always wear a helmet</div>
                    <div className="text-gray-600">Our AI detects helmet usage for safety scores</div>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
                  <div className="text-sm">
                    <div className="font-medium">Follow speed limits</div>
                    <div className="text-gray-600">Stay within designated speed zones</div>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <Camera className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div className="text-sm">
                    <div className="font-medium">AI Monitoring Active</div>
                    <div className="text-gray-600">Real-time safety analysis during rides</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}