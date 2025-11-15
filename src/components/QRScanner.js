'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Camera, Flashlight, RotateCcw } from 'lucide-react'
import QrScanner from 'qr-scanner'

export default function QRScanner({ onClose, onScan }) {
  const [isScanning, setIsScanning] = useState(false)
  const [error, setError] = useState('')
  const [hasFlash, setHasFlash] = useState(false)
  const [flashEnabled, setFlashEnabled] = useState(false)
  const videoRef = useRef(null)
  const qrScannerRef = useRef(null)

  useEffect(() => {
    if (videoRef.current) {
      initializeScanner()
    }

    return () => {
      if (qrScannerRef.current) {
        qrScannerRef.current.destroy()
      }
    }
  }, [])

  const initializeScanner = async () => {
    try {
      setIsScanning(true)
      setError('')

      const qrScanner = new QrScanner(
        videoRef.current,
        (result) => handleScanResult(result),
        {
          highlightScanRegion: true,
          highlightCodeOutline: true,
          preferredCamera: 'environment', // Use back camera
        }
      )

      qrScannerRef.current = qrScanner

      // Check if device has flash
      const hasFlashSupport = await qrScanner.hasFlash()
      setHasFlash(hasFlashSupport)

      await qrScanner.start()
    } catch (err) {
      console.error('Scanner initialization failed:', err)
      setError('Camera access denied. Please allow camera permissions and try again.')
      setIsScanning(false)
    }
  }

  const handleScanResult = (result) => {
    console.log('QR Code scanned:', result.data)
    
    // Simulate scooter unlock process
    const scooterId = extractScooterId(result.data)
    if (scooterId) {
      onScan?.(scooterId)
      onClose()
    } else {
      setError('Invalid QR code. Please scan a valid ScootMe scooter.')
    }
  }

  const extractScooterId = (qrData) => {
    // Extract scooter ID from QR code data
    // In real implementation, this would validate against your backend
    const match = qrData.match(/scooter[_-]?(\d+)/i)
    return match ? match[1] : null
  }

  const toggleFlash = async () => {
    if (qrScannerRef.current && hasFlash) {
      try {
        await qrScannerRef.current.toggleFlash()
        setFlashEnabled(!flashEnabled)
      } catch (err) {
        console.error('Flash toggle failed:', err)
      }
    }
  }

  const restartScanner = () => {
    setError('')
    if (qrScannerRef.current) {
      qrScannerRef.current.destroy()
    }
    setTimeout(() => {
      initializeScanner()
    }, 100)
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="bg-white rounded-2xl overflow-hidden max-w-md w-full"
        >
          {/* Header */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">
                Scan QR Code
              </h2>
              <button
                onClick={onClose}
                className="p-2 rounded-lg text-gray-500 hover:text-gray-700 hover:bg-gray-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-gray-600 mt-2">
              Point your camera at the QR code on the scooter
            </p>
          </div>

          {/* Scanner Area */}
          <div className="relative">
            <video
              ref={videoRef}
              className="w-full h-64 object-cover bg-gray-900"
              playsInline
              muted
            />
            
            {/* Scanning Overlay */}
            {isScanning && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-48 h-48 border-2 border-white rounded-lg relative">
                  <div className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-scooter-green rounded-tl-lg"></div>
                  <div className="absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-scooter-green rounded-tr-lg"></div>
                  <div className="absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-scooter-green rounded-bl-lg"></div>
                  <div className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-scooter-green rounded-br-lg"></div>
                  
                  {/* Scanning line animation */}
                  <motion.div
                    animate={{ y: [0, 192, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="absolute left-0 right-0 h-0.5 bg-scooter-green shadow-lg"
                  />
                </div>
              </div>
            )}

            {/* Controls */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-4">
              {hasFlash && (
                <button
                  onClick={toggleFlash}
                  className={`p-3 rounded-full ${
                    flashEnabled ? 'bg-yellow-500 text-white' : 'bg-white bg-opacity-20 text-white'
                  } backdrop-blur-sm`}
                >
                  <Flashlight className="w-5 h-5" />
                </button>
              )}
              
              <button
                onClick={restartScanner}
                className="p-3 rounded-full bg-white bg-opacity-20 text-white backdrop-blur-sm"
              >
                <RotateCcw className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Status/Error */}
          <div className="p-6">
            {error ? (
              <div className="text-center">
                <div className="text-red-600 mb-4">{error}</div>
                <button
                  onClick={restartScanner}
                  className="btn-primary bg-scooter-green hover:bg-green-600"
                >
                  Try Again
                </button>
              </div>
            ) : (
              <div className="text-center">
                <div className="flex items-center justify-center text-gray-600 mb-2">
                  <Camera className="w-5 h-5 mr-2" />
                  <span>
                    {isScanning ? 'Scanning for QR code...' : 'Initializing camera...'}
                  </span>
                </div>
                <div className="text-sm text-gray-500">
                  Make sure the QR code is clearly visible and well-lit
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}