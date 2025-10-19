"use client"

import { useEffect, useState } from "react"

interface DealClosureStageProps {
  onNext: () => void
}

export function DealClosureStage({ onNext }: DealClosureStageProps) {
  const [showConfetti, setShowConfetti] = useState(false)
  const [dealData, setDealData] = useState({
    orderNumber: "",
    totalAmount: "",
    items: [] as string[],
    estimatedDelivery: "",
  })

  useEffect(() => {
    setTimeout(() => {
      setDealData({
        orderNumber: "#ORD-2024-89456",
        totalAmount: "$369.97",
        items: ["Urban Runner Pro (Black)", "Tech Flex Jacket (Blue)", "Premium Backpack (Navy)"],
        estimatedDelivery: "3-5 business days",
      })
      setShowConfetti(true)
    }, 1500)
  }, [])

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-white">Deal Closed! 🎉</h2>
        <p className="text-slate-400">Customer successfully converted</p>
      </div>

      {/* Confetti Animation */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-blue-500 rounded-full animate-bounce"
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

      {/* Order Summary */}
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg p-8 border border-slate-700 max-w-2xl mx-auto">
        <div className="space-y-6">
          {/* Success Badge */}
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-500/20 mb-4">
              <span className="text-3xl">✓</span>
            </div>
            <h3 className="text-2xl font-bold text-green-400">Order Confirmed</h3>
          </div>

          {/* Order Details */}
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-slate-700">
              <span className="text-slate-400">Order Number</span>
              <span className="text-white font-mono font-semibold">{dealData.orderNumber}</span>
            </div>

            <div className="space-y-3">
              <p className="text-slate-400 text-sm">Items Ordered</p>
              {dealData.items.map((item, index) => (
                <div key={index} className="flex items-center gap-3 text-white">
                  <span className="text-blue-400">•</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center pt-4 border-t border-slate-700">
              <span className="text-slate-400">Total Amount</span>
              <span className="text-2xl font-bold text-green-400">{dealData.totalAmount}</span>
            </div>

            <div className="flex justify-between items-center pb-4 border-b border-slate-700">
              <span className="text-slate-400">Estimated Delivery</span>
              <span className="text-white font-semibold">{dealData.estimatedDelivery}</span>
            </div>
          </div>

          {/* Next Steps */}
          <div className="bg-blue-500/10 border border-blue-500/30 rounded p-4">
            <p className="text-blue-300 text-sm">
              ✓ Confirmation email sent to sarah.j@email.com
              <br />✓ Tracking information will be provided upon shipment
              <br />✓ Customer support available 24/7
            </p>
          </div>
        </div>
      </div>

      {/* Campaign Stats */}
      <div className="grid md:grid-cols-3 gap-4 max-w-2xl mx-auto">
        <div className="bg-slate-800 rounded-lg p-4 text-center border border-slate-700">
          <div className="text-3xl font-bold text-blue-400">1</div>
          <p className="text-slate-400 text-sm mt-2">Customer Converted</p>
        </div>
        <div className="bg-slate-800 rounded-lg p-4 text-center border border-slate-700">
          <div className="text-3xl font-bold text-green-400">$369.97</div>
          <p className="text-slate-400 text-sm mt-2">Revenue Generated</p>
        </div>
        <div className="bg-slate-800 rounded-lg p-4 text-center border border-slate-700">
          <div className="text-3xl font-bold text-cyan-400">3</div>
          <p className="text-slate-400 text-sm mt-2">Items Purchased</p>
        </div>
      </div>

      <div className="flex justify-center pt-4">
        <button
          onClick={onNext}
          className="px-8 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300"
        >
          Start New Campaign
        </button>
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
