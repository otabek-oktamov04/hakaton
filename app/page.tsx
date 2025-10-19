"use client"

import { useState } from "react"
import { AIFlowAnimation } from "@/components/ai-flow-animation"

export default function Home() {
  const [isStarted, setIsStarted] = useState(false)

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-4">
      {!isStarted ? (
        <div className="text-center space-y-8 max-w-2xl">
          <div className="space-y-4">
            <h1 className="text-5xl font-bold text-white text-balance">Rikol AI Campaign</h1>
            <p className="text-xl text-slate-300">
              Intelligent customer engagement powered by AI. Collect data, generate profiles, and close deals
              seamlessly.
            </p>
          </div>

          <button
            onClick={() => setIsStarted(true)}
            className="px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 transform hover:scale-105"
          >
            Start AI Campaign
          </button>
        </div>
      ) : (
        <div className="flex items-center justify-center w-full">
          <AIFlowAnimation onComplete={() => setIsStarted(false)} />
        </div>
      )}
    </main>
  )
}
