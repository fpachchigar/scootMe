'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, CreditCard, Lock, CheckCircle, AlertCircle } from 'lucide-react'
import { loadStripe } from '@stripe/stripe-js'
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js'

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || 'pk_test_example')

const CheckoutForm = ({ onSuccess, onError, amount = null, type = 'add_card' }) => {
  const stripe = useStripe()
  const elements = useElements()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSubmit = async (event) => {
    event.preventDefault()
    
    if (!stripe || !elements) {
      return
    }

    setLoading(true)
    setError(null)

    const cardElement = elements.getElement(CardElement)

    if (type === 'add_card') {
      // Create payment method for adding a card
      const { error, paymentMethod } = await stripe.createPaymentMethod({
        type: 'card',
        card: cardElement,
      })

      if (error) {
        setError(error.message)
        setLoading(false)
        return
      }

      // In a real app, you'd send this to your backend
      console.log('Payment method created:', paymentMethod)
      onSuccess?.(paymentMethod)
    } else if (type === 'payment' && amount) {
      // Process a payment
      try {
        // In a real app, you'd create a payment intent on your backend
        const response = await fetch('/api/create-payment-intent', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ amount: amount * 100 }) // Convert to cents
        })
        
        const { client_secret } = await response.json()
        
        const { error } = await stripe.confirmCardPayment(client_secret, {
          payment_method: {
            card: cardElement,
          }
        })

        if (error) {
          setError(error.message)
        } else {
          onSuccess?.()
        }
      } catch (err) {
        setError('Payment failed. Please try again.')
      }
    }

    setLoading(false)
  }

  const cardElementOptions = {
    style: {
      base: {
        fontSize: '16px',
        color: '#424770',
        '::placeholder': {
          color: '#aab7c4',
        },
      },
      invalid: {
        color: '#9e2146',
      },
    },
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Card Information
        </label>
        <div className="p-4 border border-gray-300 rounded-lg bg-white">
          <CardElement options={cardElementOptions} />
        </div>
      </div>

      {error && (
        <div className="flex items-center space-x-2 text-red-600 bg-red-50 p-3 rounded-lg">
          <AlertCircle className="w-4 h-4" />
          <span className="text-sm">{error}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={!stripe || loading}
        className="w-full btn-primary bg-scooter-green hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
      >
        {loading ? (
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
        ) : (
          <>
            <Lock className="w-4 h-4" />
            <span>
              {type === 'add_card' ? 'Add Card' : `Pay $${amount?.toFixed(2)}`}
            </span>
          </>
        )}
      </button>

      <div className="text-center text-xs text-gray-500">
        <div className="flex items-center justify-center space-x-1">
          <Lock className="w-3 h-3" />
          <span>Secured by Stripe</span>
        </div>
      </div>
    </form>
  )
}

export default function StripeCheckout({ onClose, onSuccess, onError, amount, type = 'add_card' }) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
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
                {type === 'add_card' ? 'Add Payment Method' : 'Complete Payment'}
              </h2>
              <button
                onClick={onClose}
                className="p-2 rounded-lg text-gray-500 hover:text-gray-700 hover:bg-gray-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {amount && (
              <p className="text-gray-600 mt-2">
                Amount: <span className="font-semibold">${amount.toFixed(2)}</span>
              </p>
            )}
          </div>

          {/* Payment Form */}
          <div className="p-6">
            <Elements stripe={stripePromise}>
              <CheckoutForm
                onSuccess={onSuccess}
                onError={onError}
                amount={amount}
                type={type}
              />
            </Elements>
          </div>

          {/* Security Notice */}
          <div className="px-6 pb-6">
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                <div className="text-sm">
                  <div className="font-medium text-gray-900">Secure Payment</div>
                  <div className="text-gray-600 mt-1">
                    Your payment information is encrypted and processed securely through Stripe.
                    We never store your card details.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}