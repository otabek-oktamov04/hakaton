"use client"

import { useEffect, useState } from "react"
import { PhoneMockup } from "../phone-mockup"

interface OrderConfirmationStageProps {
  onNext: () => void
}

export function OrderConfirmationStage({ onNext }: OrderConfirmationStageProps) {
  const [showConfetti, setShowConfetti] = useState(false)
  const [orderData, setOrderData] = useState({
    orderNumber: "",
    totalAmount: "",
    items: [] as { name: string; price: string }[],
    estimatedDelivery: "",
  })

  useEffect(() => {
    setTimeout(() => {
      setOrderData({
        orderNumber: "#ORD-2024-89456",
        totalAmount: "$369.97",
        items: [
          { name: "Burberry Polo (Green)", price: "$189.99" },
          { name: "Premium Sweater (Beige)", price: "$179.98" },
        ],
        estimatedDelivery: "3-5 business days",
      })
      setShowConfetti(true)
    }, 1000)
  }, [])

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-white">Order Confirmed! 🎉</h2>
        <p className="text-slate-400">Customer successfully converted</p>
      </div>

      {/* Confetti Animation */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-blue-500 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `-10px`,
                animation: `fall ${2 + Math.random() * 1}s linear forwards`,
                animationDelay: `${Math.random() * 0.5}s`,
              }}
            />
          ))}
        </div>
      )}

      <div className="grid md:grid-col gap-8 max-w-4xl mx-auto">
        {/* Phone Mockup */}
        <PhoneMockup title="Order Confirmation">
          <div className="p-4 space-y-4 h-full">
            {/* Success Badge */}
            <div className="text-center pt-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-500/20 mb-4">
                <span className="text-3xl">✓</span>
              </div>
              <h3 className="text-lg font-bold text-green-400">Order Confirmed</h3>
            </div>

            {/* Order Details */}
            <div className="bg-slate-800/50 rounded p-4 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-400">Order #</span>
                <span className="text-white font-mono">{orderData.orderNumber}</span>
              </div>

              <div className="border-t border-slate-700 pt-3">
                <p className="text-slate-400 mb-2">Items</p>
                {orderData.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-white mb-1">
                    <span>{item.name}</span>
                    <span>{item.price}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-slate-700 pt-3 flex justify-between font-bold">
                <span className="text-slate-300">Total</span>
                <span className="text-green-400">{orderData.totalAmount}</span>
              </div>

              <div className="border-t border-slate-700 pt-3">
                <p className="text-slate-400">Delivery</p>
                <p className="text-white">{orderData.estimatedDelivery}</p>
              </div>
            </div>

            {/* Confirmation Message */}
            <div className="bg-blue-500/10 border border-blue-500/30 rounded p-3 text-xs text-blue-300">
              ✓ Confirmation sent to email
            </div>
          </div>
        </PhoneMockup>

        {/* Order Summary */}
        <div className="space-y-4">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg p-6 border border-slate-700">
            <h3 className="text-white font-semibold mb-4">Order Summary</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-700">
                <span className="text-2xl">📦</span>
                <div>
                  <p className="text-slate-400 text-sm">Items Ordered</p>
                  <p className="text-white font-semibold">2 Premium Products</p>
                </div>
              </div>

              <div className="flex items-center gap-3 pb-3 border-b border-slate-700">
                <span className="text-2xl">💰</span>
                <div>
                  <p className="text-slate-400 text-sm">Total Amount</p>
                  <p className="text-green-400 font-semibold text-lg">{orderData.totalAmount}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-2xl">🚚</span>
                <div>
                  <p className="text-slate-400 text-sm">Estimated Delivery</p>
                  <p className="text-white font-semibold">{orderData.estimatedDelivery}</p>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={onNext}
            className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300"
          >
            Create Lead for Sales Team
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes fall {
          to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  )
}
