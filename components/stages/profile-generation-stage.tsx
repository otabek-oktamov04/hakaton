"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { useSpeech } from "@/hooks/use-speech"

interface ProfileGenerationStageProps {
  onNext: () => void
}

export function ProfileGenerationStage({ onNext }: ProfileGenerationStageProps) {
  const [isGenerating, setIsGenerating] = useState(true)
  const [generationStep, setGenerationStep] = useState(0)
  const [profileData, setProfileData] = useState({
    name: "Muhammad Ali",
    email: "muhammad.ali@email.com",
    interests: ["Fashion", "Premium Clothing", "Lifestyle"],
    purchaseHistory: "Premium Sneakers - 2 months ago",
    engagement: "Very High",
    location: "Central Asia",
    preferredStyle: "Classic & Modern",
    spendingPower: "High",
  })

  const agentMessage = "Analyzing purchase history, identifying style preferences, and generating comprehensive AI insights for this customer."
  const { isSpeaking } = useSpeech({
    text: agentMessage,
    onComplete: () => {
      // Continue with profile generation
    },
    maxDuration: 10,
    autoStart: true,
  })

  useEffect(() => {
    const steps = [
      { delay: 500, step: 1 },
      { delay: 1200, step: 2 },
      { delay: 1900, step: 3 },
      { delay: 2600, step: 4 },
    ]

    steps.forEach(({ delay, step }) => {
      setTimeout(() => setGenerationStep(step), delay)
    })

    const timer = setTimeout(() => {
      setIsGenerating(false)
    }, 3500)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-white">Generating User Profile</h2>
        <p className="text-slate-400">Creating comprehensive customer profile...</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 w-full mx-auto">
        {/* Profile Card */}
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg p-8 border border-slate-700">
          <div className="space-y-6">
            {/* Avatar */}
            <div className="flex justify-center">
              {isGenerating ? (
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-4xl font-bold text-white animate-pulse">
                  MA
                </div>
              ) : (
                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-blue-500 shadow-lg shadow-blue-500/50">
                  <Image
                    src="/user.png"
                    alt="Muhammad Ali"
                    width={128}
                    height={128}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </div>

            {/* Profile Info */}
            <div className="space-y-4">
              <div className={`transition-all duration-700 ${generationStep >= 1 ? "opacity-100" : "opacity-0"}`}>
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-white">{profileData.name}</h3>
                  <p className="text-slate-400">{profileData.email}</p>
                  <p className="text-xs text-slate-500 mt-1">📍 {profileData.location}</p>
                </div>
              </div>

              <div className={`transition-all duration-700 ${generationStep >= 2 ? "opacity-100" : "opacity-0"}`}>
                <div className="space-y-2">
                  <p className="text-sm text-slate-400">Interests & Preferences</p>
                  <div className="flex flex-wrap gap-2">
                    {profileData.interests.map((interest) => (
                      <span
                        key={interest}
                        className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs font-medium"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className={`transition-all duration-700 ${generationStep >= 3 ? "opacity-100" : "opacity-0"}`}>
                <div className="space-y-2">
                  <p className="text-sm text-slate-400">Last Purchase</p>
                  <p className="text-white font-medium">{profileData.purchaseHistory}</p>
                </div>
              </div>

              <div className={`transition-all duration-700 ${generationStep >= 4 ? "opacity-100" : "opacity-0"}`}>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <p className="text-sm text-slate-400">Engagement</p>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500 w-full" />
                      </div>
                      <span className="text-xs font-medium text-green-400">95%</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm text-slate-400">Spending Power</p>
                    <p className="text-white font-medium text-sm">💎 {profileData.spendingPower}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Generating Animation */}
        <div className="flex flex-col items-center justify-center">
          {isGenerating && (
            <div className="space-y-6 w-full">
              <div className="space-y-3">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className={`space-y-2 transition-all duration-500 ${generationStep >= i ? "opacity-100" : "opacity-50"}`}
                  >
                    <div className="text-xs text-slate-400 mb-1">
                      {i === 1 && "📊 Analyzing purchase history..."}
                      {i === 2 && "🎯 Identifying style preferences..."}
                      {i === 3 && "💬 Processing engagement data..."}
                      {i === 4 && "🤖 Generating AI insights..."}
                    </div>
                    <div className="h-2 bg-slate-700 rounded animate-pulse" style={{ width: `${70 + i * 10}%` }} />
                  </div>
                ))}
              </div>
              <div className="flex justify-center">
                <div className="w-12 h-12 border-4 border-slate-700 border-t-blue-500 rounded-full animate-spin" />
              </div>
            </div>
          )}

          {!isGenerating && (
            <div className="text-center space-y-4">
              <div className="text-5xl animate-bounce">✓</div>
              <p className="text-green-400 font-semibold">Profile Generated Successfully</p>
              <p className="text-slate-400 text-sm">Ready to engage with customer</p>
            </div>
          )}
        </div>
      </div>

      {!isGenerating && (
        <div className="flex justify-center pt-4">
          <button
            onClick={onNext}
            className="px-8 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 hover:scale-105"
          >
            Start Conversation
          </button>
        </div>
      )}
    </div>
  )
}
