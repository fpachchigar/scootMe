'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { CreditCard, Plus, Trash2, CheckCircle, AlertCircle, DollarSign, Clock, Calendar } from 'lucide-react'
import StripeCheckout from '@/components/StripeCheckout'

export default function PaymentsPage() {
  const [paymentMethods, setPaymentMethods] = useState([])
  const [showAddCard, setShowAddCard] = useState(false)
  const [recentTransactions, setRecentTransactions] = useState([])
  const [wallet, setWallet] = useState({ balance: 12.50, autoReload: true, threshold: 5.00 })

  useEffect(() => {
    // Mock payment methods
    setPaymentMethods([
      {
        id: 1,
        type: 'visa',
        lastFour: '4242',
        expiryMonth: 12,
        expiryYear: 2025,
        isDefault: true
      },
      {
        id: 2,
        type: 'mastercard',
        lastFour: '5555',
        expiryMonth: 8,
        expiryYear: 2026,
        isDefault: false
      }
    ])

    // Mock transaction history
    setRecentTransactions([
      {
        id: 1,
        type: 'ride',
        amount: 4.75,
        date: new Date('2024-10-30T14:30:00'),
        scooterId: 'SC-1234',
        duration: '12 min',
        distance: '1.8 miles'
      },
      {
        id: 2,
        type: 'wallet_reload',
        amount: 20.00,
        date: new Date('2024-10-29T09:15:00'),
        description: 'Auto-reload'
      },
      {
        id: 3,
        type: 'ride',
        amount: 3.25,
        date: new Date('2024-10-28T16:45:00'),
        scooterId: 'SC-0987',
        duration: '8 min',
        distance: '1.2 miles'
      }
    ])
  }, [])

  const handleDeletePaymentMethod = (id) => {
    setPaymentMethods(prev => prev.filter(method => method.id !== id))
  }

  const handleSetDefault = (id) => {
    setPaymentMethods(prev => prev.map(method => ({
      ...method,
      isDefault: method.id === id
    })))
  }

  const getCardIcon = (type) => {
    const icons = {
      visa: '💳',
      mastercard: '💳',
      amex: '💳',
      discover: '💳'
    }
    return icons[type] || '💳'
  }

  const formatTransactionType = (type) => {
    const types = {
      ride: 'Scooter Ride',
      wallet_reload: 'Wallet Reload',
      refund: 'Refund',
      fee: 'Service Fee'
    }
    return types[type] || type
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
            Payments & Wallet
          </h1>
          <p className="text-xl text-gray-600">
            Manage your payment methods and view transaction history
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Wallet & Payment Methods */}
          <div className="lg:col-span-2 space-y-8">
            {/* Wallet Balance */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="card bg-gradient-to-r from-primary-600 to-primary-700 text-white"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">ScootMe Wallet</h2>
                <DollarSign className="w-8 h-8" />
              </div>
              
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-3xl font-bold">${wallet.balance.toFixed(2)}</div>
                  <div className="text-primary-100">Available Balance</div>
                </div>
                <button className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg transition-colors">
                  Add Funds
                </button>
              </div>

              {/* Auto-reload Settings */}
              <div className="border-t border-white/20 pt-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Auto-reload</div>
                    <div className="text-sm text-primary-100">
                      When balance falls below ${wallet.threshold.toFixed(2)}
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={wallet.autoReload}
                      onChange={(e) => setWallet(prev => ({ ...prev, autoReload: e.target.checked }))}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-white/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-scooter-green"></div>
                  </label>
                </div>
              </div>
            </motion.div>

            {/* Payment Methods */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="card"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Payment Methods</h2>
                <button
                  onClick={() => setShowAddCard(true)}
                  className="btn-primary flex items-center space-x-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Card</span>
                </button>
              </div>

              <div className="space-y-4">
                {paymentMethods.map((method) => (
                  <div
                    key={method.id}
                    className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-primary-300 transition-colors"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="text-2xl">{getCardIcon(method.type)}</div>
                      <div>
                        <div className="font-medium">
                          •••• •••• •••• {method.lastFour}
                        </div>
                        <div className="text-sm text-gray-500">
                          Expires {method.expiryMonth}/{method.expiryYear}
                        </div>
                      </div>
                      {method.isDefault && (
                        <span className="bg-scooter-green text-white px-2 py-1 rounded-full text-xs font-medium">
                          Default
                        </span>
                      )}
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      {!method.isDefault && (
                        <button
                          onClick={() => handleSetDefault(method.id)}
                          className="text-primary-600 hover:text-primary-700 text-sm"
                        >
                          Set Default
                        </button>
                      )}
                      <button
                        onClick={() => handleDeletePaymentMethod(method.id)}
                        className="text-red-600 hover:text-red-700 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column - Transaction History */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="card"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Transactions</h2>
              
              <div className="space-y-4">
                {recentTransactions.map((transaction) => (
                  <div
                    key={transaction.id}
                    className="flex items-center justify-between p-3 border-b border-gray-100 last:border-b-0"
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-lg ${
                        transaction.type === 'ride' ? 'bg-blue-100 text-blue-600' :
                        transaction.type === 'wallet_reload' ? 'bg-green-100 text-green-600' :
                        'bg-gray-100 text-gray-600'
                      }`}>
                        {transaction.type === 'ride' ? 
                          <Clock className="w-4 h-4" /> : 
                          <DollarSign className="w-4 h-4" />
                        }
                      </div>
                      
                      <div>
                        <div className="font-medium text-sm">
                          {formatTransactionType(transaction.type)}
                        </div>
                        <div className="text-xs text-gray-500">
                          {transaction.scooterId && `${transaction.scooterId} • `}
                          {transaction.duration && `${transaction.duration} • `}
                          {transaction.distance || transaction.description}
                        </div>
                        <div className="text-xs text-gray-400">
                          {transaction.date.toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                    
                    <div className={`font-semibold ${
                      transaction.type === 'wallet_reload' ? 'text-green-600' : 'text-gray-900'
                    }`}>
                      {transaction.type === 'wallet_reload' ? '+' : '-'}${transaction.amount.toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
              
              <button className="w-full mt-4 text-primary-600 hover:text-primary-700 text-sm font-medium">
                View All Transactions
              </button>
            </motion.div>

            {/* Monthly Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="card"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4">This Month</h3>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Rides</span>
                  <span className="font-medium">23</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Spent</span>
                  <span className="font-medium">$87.50</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Distance Traveled</span>
                  <span className="font-medium">34.2 miles</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">CO₂ Saved</span>
                  <span className="font-medium text-scooter-green">12.4 lbs</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Add Card Modal */}
      {showAddCard && (
        <StripeCheckout
          onClose={() => setShowAddCard(false)}
          onSuccess={() => {
            setShowAddCard(false)
            // Refresh payment methods
          }}
        />
      )}
    </div>
  )
}