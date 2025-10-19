"use client"

import { useEffect, useState } from "react"
import { PhoneMockup } from "../phone-mockup"
import { useSpeech } from "@/hooks/use-speech"

interface CallStageProps {
  onNext: () => void
}

export function CallStage({ onNext }: CallStageProps) {
  const [duration, setDuration] = useState(0)
  const [callEnded, setCallEnded] = useState(false)

  const agentMessage = "Hi Muhammad! Great news about your order. Our specialist will contact you shortly."
  const { isSpeaking } = useSpeech({
    text: agentMessage,
    onComplete: () => {
      // Auto-advance after speaking
      setTimeout(() => {
        setCallEnded(true)
        setTimeout(onNext, 1500)
      }, 1000)
    },
    maxDuration: 10,
    autoStart: true,
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setDuration((prev) => prev + 1)
    }, 1000)

    const endTimer = setTimeout(() => {
      setCallEnded(true)
      setTimeout(onNext, 1500)
    }, 30000)

    return () => {
      clearInterval(timer)
      clearTimeout(endTimer)
    }
  }, [onNext])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const callTranscript = [
    { speaker: "Agent", text: "Hi Muhammad! Great news about your order." },
    { speaker: "Customer", text: "Thanks! I'm excited to receive it." },
    { speaker: "Agent", text: "Perfect! Our specialist will contact you shortly." },
    { speaker: "Customer", text: "Sounds good, thank you!" },
  ]

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-white">AI Agent Call</h2>
        <p className="text-slate-400">Finalizing the deal with customer...</p>
        {isSpeaking && (
          <p className="text-green-400 text-sm flex items-center justify-center gap-1">
            <span>📞 Speaking</span>
            <span className="animate-bounce">•</span>
            <span className="animate-bounce delay-100">•</span>
            <span className="animate-bounce delay-200">•</span>
          </p>
        )}
      </div>

      <div className="grid md:grid-cols gap-8 max-w-4xl mx-auto">
        {/* Phone Mockup */}
        <PhoneMockup title="Customer Phone">
          <div className="p-4 space-y-4 h-full flex flex-col">
            {/* Call Header */}
            <div className="text-center pt-8 pb-4 border-b border-slate-700">
              <div className="text-3xl mb-2">🤖</div>
              <h3 className="text-white font-semibold">Rikol AI Agent</h3>
              <p className="text-sm text-slate-400">Call in progress</p>
            </div>

            {/* Call Duration */}
            <div className="text-center py-4">
              <div className="text-4xl font-bold text-blue-400 font-mono">{formatTime(duration)}</div>
            </div>

            {/* Call Transcript */}
            <div className="flex-1 overflow-y-auto space-y-3 text-xs">
              {callTranscript.map((item, idx) => (
                <div key={idx} className={item.speaker === "Agent" ? "text-left" : "text-right"}>
                  <div
                    className={`inline-block max-w-48 px-3 py-2 rounded-lg ${
                      item.speaker === "Agent" ? "bg-blue-500 text-white" : "bg-slate-700 text-slate-100"
                    }`}
                  >
                    <p className="font-semibold text-xs mb-1">{item.speaker}</p>
                    <p>{item.text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Call Controls */}
            <div className="flex justify-center gap-4 pt-4 border-t border-slate-700">
              <button className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-white">
                🔇
              </button>
              <button className="w-10 h-10 rounded-full bg-red-500 flex items-center justify-center text-white">
                📞
              </button>
              <button className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-white">
                ⏺️
              </button>
            </div>
          </div>
        </PhoneMockup>

        {/* Call Metrics */}
        <div className="space-y-4">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg p-6 border border-slate-700">
            <h3 className="text-white font-semibold mb-4">Call Metrics</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Duration</span>
                <span className="text-white font-mono">{formatTime(duration)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Call Quality</span>
                <span className="text-green-400">Excellent</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Customer Sentiment</span>
                <span className="text-green-400">Very Positive</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Conversion Status</span>
                <span className="text-blue-400">Confirmed</span>
              </div>
            </div>
          </div>

          {callEnded && (
            <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
              <p className="text-green-400 text-sm font-semibold">✓ Call completed successfully</p>
              <p className="text-green-300 text-xs mt-2">Moving to order confirmation...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
