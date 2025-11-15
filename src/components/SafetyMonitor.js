'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Shield, AlertTriangle, CheckCircle, Camera, Gauge, Eye, Brain } from 'lucide-react'

export default function SafetyMonitor({ ride, settings }) {
  const [helmetDetected, setHelmetDetected] = useState(true)
  const [speedWarning, setSpeedWarning] = useState(false)
  const [safetyAlerts, setSafetyAlerts] = useState([])
  const [aiAnalysis, setAiAnalysis] = useState({
    posture: 'Good',
    attention: 'Focused',
    riskLevel: 'Low'
  })

  useEffect(() => {
    // Simulate real-time safety monitoring
    const interval = setInterval(() => {
      // Simulate helmet detection
      if (settings.helmetDetection) {
        setHelmetDetected(Math.random() > 0.1) // 90% helmet detection rate
      }

      // Speed monitoring
      const currentSpeed = ride.currentSpeed || Math.random() * 18
      setSpeedWarning(currentSpeed > settings.speedLimit)

      // AI analysis simulation
      setAiAnalysis({
        posture: Math.random() > 0.2 ? 'Good' : 'Needs Attention',
        attention: Math.random() > 0.15 ? 'Focused' : 'Distracted',
        riskLevel: currentSpeed > settings.speedLimit ? 'High' : Math.random() > 0.8 ? 'Medium' : 'Low'
      })

      // Generate safety alerts
      const alerts = []
      if (!helmetDetected && settings.helmetDetection) {
        alerts.push({ id: 1, type: 'warning', message: 'Helmet not detected', icon: <Shield className="w-4 h-4" /> })
      }
      if (speedWarning) {
        alerts.push({ id: 2, type: 'danger', message: `Speed limit exceeded (${settings.speedLimit} mph)`, icon: <Gauge className="w-4 h-4" /> })
      }
      if (aiAnalysis.attention === 'Distracted') {
        alerts.push({ id: 3, type: 'warning', message: 'Distracted riding detected', icon: <Eye className="w-4 h-4" /> })
      }
      setSafetyAlerts(alerts)
    }, 2000)

    return () => clearInterval(interval)
  }, [ride, settings, helmetDetected, speedWarning])

  const getSafetyScoreColor = (score) => {
    if (score >= 90) return 'text-green-600'
    if (score >= 70) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getRiskLevelColor = (level) => {
    switch (level) {
      case 'Low': return 'text-green-600 bg-green-100'
      case 'Medium': return 'text-yellow-600 bg-yellow-100'
      case 'High': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">AI Safety Monitor</h2>
        <div className="flex items-center space-x-2">
          <Brain className="w-5 h-5 text-blue-600" />
          <span className="text-sm font-medium text-blue-600">AI Active</span>
        </div>
      </div>

      {/* Safety Score */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-lg font-medium">Safety Score</span>
          <span className={`text-2xl font-bold ${getSafetyScoreColor(ride.safetyScore)}`}>
            {ride.safetyScore}%
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${ride.safetyScore}%` }}
            transition={{ duration: 0.5 }}
            className={`h-3 rounded-full ${
              ride.safetyScore >= 90 ? 'bg-green-500' :
              ride.safetyScore >= 70 ? 'bg-yellow-500' : 'bg-red-500'
            }`}
          />
        </div>
      </div>

      {/* Real-time Monitoring */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* Helmet Detection */}
        <div className="text-center">
          <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2 ${
            helmetDetected ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
          }`}>
            <Shield className="w-6 h-6" />
          </div>
          <div className="text-sm font-medium">Helmet Status</div>
          <div className={`text-xs ${helmetDetected ? 'text-green-600' : 'text-red-600'}`}>
            {helmetDetected ? 'Detected' : 'Not Detected'}
          </div>
        </div>

        {/* Speed Monitoring */}
        <div className="text-center">
          <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2 ${
            speedWarning ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
          }`}>
            <Gauge className="w-6 h-6" />
          </div>
          <div className="text-sm font-medium">Speed Status</div>
          <div className={`text-xs ${speedWarning ? 'text-red-600' : 'text-green-600'}`}>
            {speedWarning ? 'Over Limit' : 'Within Limit'}
          </div>
        </div>
      </div>

      {/* AI Analysis */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-3">AI Behavior Analysis</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-sm text-gray-600">Posture</div>
            <div className={`text-sm font-medium ${
              aiAnalysis.posture === 'Good' ? 'text-green-600' : 'text-yellow-600'
            }`}>
              {aiAnalysis.posture}
            </div>
          </div>
          <div className="text-center">
            <div className="text-sm text-gray-600">Attention</div>
            <div className={`text-sm font-medium ${
              aiAnalysis.attention === 'Focused' ? 'text-green-600' : 'text-red-600'
            }`}>
              {aiAnalysis.attention}
            </div>
          </div>
          <div className="text-center">
            <div className="text-sm text-gray-600">Risk Level</div>
            <div className={`text-xs px-2 py-1 rounded-full font-medium ${getRiskLevelColor(aiAnalysis.riskLevel)}`}>
              {aiAnalysis.riskLevel}
            </div>
          </div>
        </div>
      </div>

      {/* Safety Alerts */}
      {safetyAlerts.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-3">Active Alerts</h3>
          <div className="space-y-2">
            {safetyAlerts.map((alert) => (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`flex items-center space-x-3 p-3 rounded-lg ${
                  alert.type === 'danger' ? 'bg-red-50 text-red-700' :
                  alert.type === 'warning' ? 'bg-yellow-50 text-yellow-700' :
                  'bg-blue-50 text-blue-700'
                }`}
              >
                {alert.icon}
                <span className="text-sm font-medium">{alert.message}</span>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* No Alerts */}
      {safetyAlerts.length === 0 && (
        <div className="text-center py-4">
          <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
          <div className="text-sm font-medium text-green-600">All Safety Checks Passed</div>
          <div className="text-xs text-gray-500">AI monitoring active - ride safely!</div>
        </div>
      )}
    </div>
  )
}