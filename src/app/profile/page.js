'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { User, Settings, Shield, Bell, CreditCard, MapPin, Award, Edit2, Camera, Phone, Mail, Calendar } from 'lucide-react'

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState('profile')
  const [user, setUser] = useState({
    name: 'Alex Johnson',
    email: 'alex.johnson@email.com',
    phone: '+1 (555) 123-4567',
    joinDate: '2024-03-15',
    avatar: null,
    verified: true,
    emergencyContact: 'Sarah Johnson',
    emergencyPhone: '+1 (555) 987-6543'
  })
  
  const [stats, setStats] = useState({
    totalRides: 127,
    totalDistance: 45.2,
    totalTime: 320,
    co2Saved: 89.4,
    safetyScore: 96,
    achievements: 8
  })

  const [notifications, setNotifications] = useState({
    rideAlerts: true,
    safetyAlerts: true,
    promotions: false,
    weeklyReport: true,
    lowBattery: true
  })

  const [privacy, setPrivacy] = useState({
    locationSharing: true,
    rideHistory: 'friends',
    profileVisibility: 'public',
    dataCollection: true
  })

  const achievements = [
    { id: 1, name: 'First Ride', description: 'Complete your first scooter ride', earned: true, date: '2024-03-15' },
    { id: 2, name: 'Safety Champion', description: '100% helmet usage for 30 days', earned: true, date: '2024-04-20' },
    { id: 3, name: 'Eco Warrior', description: 'Save 50 lbs of CO₂', earned: true, date: '2024-05-10' },
    { id: 4, name: 'Speed Demon', description: 'Reach 20 mph safely', earned: true, date: '2024-06-05' },
    { id: 5, name: 'Distance Master', description: 'Ride 50+ miles total', earned: false, progress: 90 },
    { id: 6, name: 'Night Rider', description: 'Complete 10 night rides safely', earned: false, progress: 60 },
  ]

  const tabs = [
    { id: 'profile', label: 'Profile', icon: <User className="w-4 h-4" /> },
    { id: 'stats', label: 'Statistics', icon: <Award className="w-4 h-4" /> },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-4 h-4" /> },
    { id: 'privacy', label: 'Privacy', icon: <Shield className="w-4 h-4" /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell className="w-4 h-4" /> },
  ]

  const handleNotificationChange = (key, value) => {
    setNotifications(prev => ({ ...prev, [key]: value }))
  }

  const handlePrivacyChange = (key, value) => {
    setPrivacy(prev => ({ ...prev, [key]: value }))
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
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
          <h1 className="text-4xl font-bold text-gray-900 mb-4">My Profile</h1>
          <p className="text-xl text-gray-600">Manage your account and preferences</p>
        </motion.div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="card sticky top-24"
            >
              {/* Profile Summary */}
              <div className="text-center mb-6">
                <div className="relative mx-auto w-20 h-20 mb-4">
                  <div className="w-20 h-20 bg-primary-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                    {user.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <button className="absolute -bottom-1 -right-1 w-6 h-6 bg-scooter-green rounded-full flex items-center justify-center text-white hover:bg-green-600 transition-colors">
                    <Camera className="w-3 h-3" />
                  </button>
                </div>
                <h3 className="font-semibold text-gray-900">{user.name}</h3>
                <p className="text-sm text-gray-600">{user.email}</p>
                {user.verified && (
                  <span className="inline-flex items-center space-x-1 text-xs text-green-600 bg-green-50 px-2 py-1 rounded-full mt-2">
                    <Shield className="w-3 h-3" />
                    <span>Verified</span>
                  </span>
                )}
              </div>

              {/* Navigation Tabs */}
              <nav className="space-y-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                      activeTab === tab.id
                        ? 'bg-primary-50 text-primary-600 border border-primary-200'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {tab.icon}
                    <span className="text-sm font-medium">{tab.label}</span>
                  </button>
                ))}
              </nav>
            </motion.div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              {/* Profile Tab */}
              {activeTab === 'profile' && (
                <div className="card">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">Profile Information</h2>
                    <button className="btn-secondary flex items-center space-x-2">
                      <Edit2 className="w-4 h-4" />
                      <span>Edit</span>
                    </button>
                  </div>

                  <div className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                        <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                          <User className="w-4 h-4 text-gray-400" />
                          <span className="text-gray-900">{user.name}</span>
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                        <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                          <Mail className="w-4 h-4 text-gray-400" />
                          <span className="text-gray-900">{user.email}</span>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                        <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                          <Phone className="w-4 h-4 text-gray-400" />
                          <span className="text-gray-900">{user.phone}</span>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Member Since</label>
                        <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                          <Calendar className="w-4 h-4 text-gray-400" />
                          <span className="text-gray-900">{formatDate(user.joinDate)}</span>
                        </div>
                      </div>
                    </div>

                    {/* Emergency Contact */}
                    <div className="border-t pt-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Emergency Contact</h3>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Contact Name</label>
                          <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                            <User className="w-4 h-4 text-gray-400" />
                            <span className="text-gray-900">{user.emergencyContact}</span>
                          </div>
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Contact Phone</label>
                          <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                            <Phone className="w-4 h-4 text-gray-400" />
                            <span className="text-gray-900">{user.emergencyPhone}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Statistics Tab */}
              {activeTab === 'stats' && (
                <div className="space-y-8">
                  {/* Stats Overview */}
                  <div className="card">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Riding Statistics</h2>
                    <div className="grid md:grid-cols-3 gap-6">
                      <div className="text-center p-6 bg-blue-50 rounded-lg">
                        <div className="text-3xl font-bold text-blue-600 mb-2">{stats.totalRides}</div>
                        <div className="text-gray-600">Total Rides</div>
                      </div>
                      <div className="text-center p-6 bg-green-50 rounded-lg">
                        <div className="text-3xl font-bold text-green-600 mb-2">{stats.totalDistance}</div>
                        <div className="text-gray-600">Miles Traveled</div>
                      </div>
                      <div className="text-center p-6 bg-purple-50 rounded-lg">
                        <div className="text-3xl font-bold text-purple-600 mb-2">{stats.totalTime}</div>
                        <div className="text-gray-600">Minutes Riding</div>
                      </div>
                    </div>
                  </div>

                  {/* Environmental Impact */}
                  <div className="card">
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Environmental Impact</h3>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="flex items-center space-x-4 p-4 bg-green-50 rounded-lg">
                        <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                          <span className="text-white text-xl">🌱</span>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-green-600">{stats.co2Saved} lbs</div>
                          <div className="text-gray-600">CO₂ Saved</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4 p-4 bg-blue-50 rounded-lg">
                        <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                          <Shield className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-blue-600">{stats.safetyScore}%</div>
                          <div className="text-gray-600">Safety Score</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Achievements */}
                  <div className="card">
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Achievements</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      {achievements.map((achievement) => (
                        <div
                          key={achievement.id}
                          className={`p-4 rounded-lg border-2 ${
                            achievement.earned 
                              ? 'border-green-200 bg-green-50' 
                              : 'border-gray-200 bg-gray-50'
                          }`}
                        >
                          <div className="flex items-start space-x-3">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                              achievement.earned ? 'bg-green-500' : 'bg-gray-400'
                            }`}>
                              <Award className="w-4 h-4 text-white" />
                            </div>
                            <div className="flex-1">
                              <h4 className="font-semibold text-gray-900">{achievement.name}</h4>
                              <p className="text-sm text-gray-600">{achievement.description}</p>
                              {achievement.earned ? (
                                <p className="text-xs text-green-600 mt-1">
                                  Earned {formatDate(achievement.date)}
                                </p>
                              ) : (
                                <div className="mt-2">
                                  <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div 
                                      className="bg-blue-600 h-2 rounded-full" 
                                      style={{ width: `${achievement.progress}%` }}
                                    ></div>
                                  </div>
                                  <p className="text-xs text-gray-500 mt-1">{achievement.progress}% complete</p>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Settings Tab */}
              {activeTab === 'settings' && (
                <div className="card">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Account Settings</h2>
                  <div className="space-y-6">
                    <div className="border-b border-gray-200 pb-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Password & Security</h3>
                      <div className="space-y-4">
                        <button className="btn-secondary w-full md:w-auto">Change Password</button>
                        <button className="btn-secondary w-full md:w-auto ml-0 md:ml-4">Enable Two-Factor Auth</button>
                      </div>
                    </div>
                    
                    <div className="border-b border-gray-200 pb-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Methods</h3>
                      <div className="space-y-4">
                        <button className="btn-secondary w-full md:w-auto">Manage Payment Methods</button>
                        <button className="btn-secondary w-full md:w-auto ml-0 md:ml-4">Billing History</button>
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Account Actions</h3>
                      <div className="space-y-4">
                        <button className="btn-secondary w-full md:w-auto">Download My Data</button>
                        <button className="text-red-600 hover:text-red-700 w-full md:w-auto ml-0 md:ml-4">Delete Account</button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Notifications Tab */}
              {activeTab === 'notifications' && (
                <div className="card">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Notification Preferences</h2>
                  <div className="space-y-6">
                    {Object.entries(notifications).map(([key, value]) => (
                      <div key={key} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
                        <div>
                          <h4 className="font-medium text-gray-900 capitalize">
                            {key.replace(/([A-Z])/g, ' $1').trim()}
                          </h4>
                          <p className="text-sm text-gray-600">
                            {key === 'rideAlerts' && 'Get notified about ride updates and completion'}
                            {key === 'safetyAlerts' && 'Receive safety warnings and emergency notifications'}
                            {key === 'promotions' && 'Marketing emails and promotional offers'}
                            {key === 'weeklyReport' && 'Weekly summary of your rides and statistics'}
                            {key === 'lowBattery' && 'Alerts when scooter battery is running low'}
                          </p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={value}
                            onChange={(e) => handleNotificationChange(key, e.target.checked)}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-scooter-green"></div>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Privacy Tab */}
              {activeTab === 'privacy' && (
                <div className="card">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Privacy Settings</h2>
                  <div className="space-y-6">
                    <div className="space-y-6">
                      <div className="flex items-center justify-between py-3 border-b border-gray-100">
                        <div>
                          <h4 className="font-medium text-gray-900">Location Sharing</h4>
                          <p className="text-sm text-gray-600">Allow the app to access your location for better service</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={privacy.locationSharing}
                            onChange={(e) => handlePrivacyChange('locationSharing', e.target.checked)}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-scooter-green"></div>
                        </label>
                      </div>

                      <div className="py-3 border-b border-gray-100">
                        <h4 className="font-medium text-gray-900 mb-2">Ride History Visibility</h4>
                        <p className="text-sm text-gray-600 mb-3">Choose who can see your ride history</p>
                        <select 
                          value={privacy.rideHistory}
                          onChange={(e) => handlePrivacyChange('rideHistory', e.target.value)}
                          className="w-full md:w-auto px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        >
                          <option value="private">Only Me</option>
                          <option value="friends">Friends Only</option>
                          <option value="public">Public</option>
                        </select>
                      </div>

                      <div className="py-3 border-b border-gray-100">
                        <h4 className="font-medium text-gray-900 mb-2">Profile Visibility</h4>
                        <p className="text-sm text-gray-600 mb-3">Control who can find and view your profile</p>
                        <select 
                          value={privacy.profileVisibility}
                          onChange={(e) => handlePrivacyChange('profileVisibility', e.target.value)}
                          className="w-full md:w-auto px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        >
                          <option value="private">Private</option>
                          <option value="friends">Friends Only</option>
                          <option value="public">Public</option>
                        </select>
                      </div>

                      <div className="flex items-center justify-between py-3">
                        <div>
                          <h4 className="font-medium text-gray-900">Data Collection</h4>
                          <p className="text-sm text-gray-600">Allow anonymous data collection to improve our services</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={privacy.dataCollection}
                            onChange={(e) => handlePrivacyChange('dataCollection', e.target.checked)}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-scooter-green"></div>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}