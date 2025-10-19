"use client"

import { useEffect, useState } from "react"
import { PhoneMockup } from "../phone-mockup"
import { useSpeech } from "@/hooks/use-speech"

interface DataCollectionStageProps {
  onNext: () => void
}

const platforms = [
  { name: "Instagram", icon: "📷", color: "from-pink-500 to-rose-500", dataPoints: "2,450 posts" },
  { name: "Telegram", icon: "✈️", color: "from-blue-500 to-cyan-500", dataPoints: "1,200 messages" },
  { name: "Email", icon: "📧", color: "from-purple-500 to-pink-500", dataPoints: "450 emails" },
  { name: "CRM", icon: "📊", color: "from-green-500 to-emerald-500", dataPoints: "8 purchases" },
  { name: "Twitter", icon: "𝕏", color: "from-slate-700 to-slate-900", dataPoints: "890 tweets" },
  { name: "LinkedIn", icon: "💼", color: "from-blue-600 to-blue-800", dataPoints: "Professional" },
]

export function DataCollectionStage({ onNext }: DataCollectionStageProps) {
  const [activeIndex, setActiveIndex] = useState(-1)
  const [isComplete, setIsComplete] = useState(false)
  const [collectedData, setCollectedData] = useState(0)

  const agentMessage = "Gathering customer information from all platforms... Data collection in progress."
  const { isSpeaking } = useSpeech({
    text: agentMessage,
    onComplete: () => {
      // Auto-advance after speech completes
      setTimeout(() => {
        setIsComplete(true)
        setTimeout(onNext, 500)
      }, 1000)
    },
    maxDuration: 10,
    autoStart: true,
  })

  useEffect(() => {
    if (activeIndex < platforms.length - 1) {
      const timer = setTimeout(() => {
        setActiveIndex(activeIndex + 1)
        setCollectedData((prev) => prev + Math.floor(Math.random() * 1000) + 500)
      }, 600)
      return () => clearTimeout(timer)
    } else if (activeIndex === platforms.length - 1) {
      const timer = setTimeout(() => {
        setIsComplete(true)
        setCollectedData(7890)
      }, 800)
      return () => clearTimeout(timer)
    }
  }, [activeIndex])

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-white">Collecting Data</h2>
        <p className="text-slate-400">Gathering customer information from all platforms...</p>
        {isSpeaking && (
          <p className="text-blue-400 text-sm flex items-center justify-center gap-1">
            <span>🤖 AI Speaking</span>
            <span className="animate-bounce">•</span>
            <span className="animate-bounce delay-100">•</span>
            <span className="animate-bounce delay-200">•</span>
          </p>
        )}
      </div>

      <div className="grid md:grid-cols- gap-8 max-w-4xl mx-auto">
        {/* Phone Mockup */}
        <PhoneMockup title="Data Collection">
          <div className="p-4 space-y-3 h-full">
            <h3 className="text-white font-semibold text-center pt-4">Syncing Data...</h3>
            <div className="space-y-2">
              {platforms.map((platform, index) => (
                <div
                  key={platform.name}
                  className={`p-3 rounded-lg transition-all duration-300 ${
                    index <= activeIndex ? `bg-gradient-to-r ${platform.color}` : "bg-slate-700"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{platform.icon}</span>
                      <div>
                        <p className="text-white text-xs font-semibold">{platform.name}</p>
                        <p className="text-white/70 text-xs">{platform.dataPoints}</p>
                      </div>
                    </div>
                    {index <= activeIndex && <span className="text-white text-sm">✓</span>}
                  </div>
                  {index === activeIndex && (
                    <div className="mt-2 h-1 bg-white/30 rounded overflow-hidden">
                      <div className="h-full bg-white animate-pulse" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </PhoneMockup>

        {/* Data Collection Stats */}
        <div className="space-y-4">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg p-6 border border-slate-700">
            <h3 className="text-white font-semibold mb-4">Collection Progress</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-slate-400">Data Points Collected</span>
                  <span className="text-blue-400 font-semibold">{collectedData.toLocaleString()}</span>
                </div>
                <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 transition-all duration-300"
                    style={{ width: `${((activeIndex + 1) / platforms.length) * 100}%` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-700">
                <div className="bg-slate-800/50 rounded p-3 text-center">
                  <div className="text-2xl font-bold text-blue-400">{activeIndex + 1}</div>
                  <p className="text-slate-400 text-xs mt-1">Platforms Synced</p>
                </div>
                <div className="bg-slate-800/50 rounded p-3 text-center">
                  <div className="text-2xl font-bold text-green-400">98%</div>
                  <p className="text-slate-400 text-xs mt-1">Data Quality</p>
                </div>
              </div>

              <div className="bg-blue-500/10 border border-blue-500/30 rounded p-3 text-xs text-blue-300">
                ✓ Real-time data synchronization
                <br />✓ Privacy-compliant collection
                <br />✓ AI-powered analysis
              </div>
            </div>
          </div>

          {isComplete && (
            <button
              onClick={onNext}
              className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 animate-pulse"
            >
              Continue to Profile
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
