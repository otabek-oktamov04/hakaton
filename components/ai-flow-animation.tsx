"use client"

import { useState } from "react"
import { DataCollectionStage } from "./stages/data-collection-stage"
import { ProfileGenerationStage } from "./stages/profile-generation-stage"
import { ConversationStage } from "./stages/conversation-stage"
import { CallStage } from "./stages/call-stage"
import { OrderConfirmationStage } from "./stages/order-confirmation-stage"
import { LeadGenerationStage } from "./stages/lead-generation-stage"

type Stage = "data" | "profile" | "conversation" | "call" | "order" | "lead"

interface AIFlowAnimationProps {
  onComplete: () => void
}

export function AIFlowAnimation({ onComplete }: AIFlowAnimationProps) {
  const [currentStage, setCurrentStage] = useState<Stage>("data")
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const stages: Stage[] = ["data", "profile", "conversation", "call", "order", "lead"]
  const currentIndex = stages.indexOf(currentStage)

  const handleNextStage = () => {
    if (currentIndex < stages.length - 1) {
      setIsTransitioning(true)
      setTimeout(() => {
        setCurrentStage(stages[currentIndex + 1])
        setIsTransitioning(false)
      }, 500)
    } else {
      onComplete()
    }
  }

  return (
    <div className="w-full flex">
      {/* Left Sidebar - Collapsible Timeline */}
      <div className={`fixed left-0 top-0 h-screen z-40 transition-all duration-300 ${
        sidebarOpen ? "w-64" : "w-16"
      } bg-gradient-to-b from-slate-900 to-slate-950 border-r border-slate-800 flex flex-col`}>
        {/* Toggle Button */}
        <div className="flex items-center justify-between p-4 border-b border-slate-800">
          {sidebarOpen && <h3 className="text-sm font-semibold text-slate-300">Progress</h3>}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-slate-400 hover:text-cyan-400 transition-colors"
          >
            {sidebarOpen ? "←" : "→"}
          </button>
        </div>

        {/* Vertical Timeline */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {stages.map((stage, index) => {
            const stageNames = { data: "Data", profile: "Profile", conversation: "Chat", call: "Call", order: "Order", lead: "Lead" }
            const stageDescriptions = {
              data: "Gathering customer info",
              profile: "Building user profile",
              conversation: "Personalized engagement",
              call: "Finalizing the deal",
              order: "Confirming purchase",
              lead: "Lead assignment"
            }
            const isActive = index <= currentIndex
            const isCurrentStage = index === currentIndex
            
            return (
              <div key={stage} className="flex gap-3 relative">
                {/* Timeline dot */}
                <div className="flex flex-col items-center">
                  <div className={`w-3 h-3 rounded-full transition-all duration-500 flex-shrink-0 ${
                    isCurrentStage ? "w-4 h-4 bg-gradient-to-r from-blue-500 to-cyan-500 ring-2 ring-blue-500" :
                    isActive ? "bg-gradient-to-r from-blue-500 to-cyan-500" : "bg-slate-700"
                  }`} />
                  {index < stages.length - 1 && (
                    <div className={`w-0.5 h-12 mt-2 transition-all duration-500 ${
                      index < currentIndex ? "bg-gradient-to-b from-blue-500 to-cyan-500" : "bg-slate-700"
                    }`} />
                  )}
                </div>

                {/* Stage label and description */}
                {sidebarOpen && (
                  <div className="flex-1 pt-0.5 space-y-1">
                    <p className={`text-sm font-semibold transition-colors duration-500 ${
                      isActive ? "text-cyan-400" : "text-slate-500"
                    }`}>
                      {stageNames[stage as keyof typeof stageNames]}
                    </p>
                    <p className="text-sm text-slate-400 leading-tight">
                      {stageDescriptions[stage as keyof typeof stageDescriptions]}
                    </p>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Main Content Area */}
      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-16"} flex items-center justify-center px-4 pr-[35rem]`}>
        <div className={`transition-opacity duration-500 w-full max-w-5xl ${isTransitioning ? "opacity-0" : "opacity-100"}`}>
          {currentStage === "data" && <DataCollectionStage onNext={handleNextStage} />}
          {currentStage === "profile" && <ProfileGenerationStage onNext={handleNextStage} />}
          {currentStage === "conversation" && <ConversationStage onNext={handleNextStage} />}
          {currentStage === "call" && <CallStage onNext={handleNextStage} />}
          {currentStage === "order" && <OrderConfirmationStage onNext={handleNextStage} />}
          {currentStage === "lead" && <LeadGenerationStage onNext={handleNextStage} />}
        </div>
      </div>
    </div>
  )
}
