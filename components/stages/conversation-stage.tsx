"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { PhoneMockup } from "../phone-mockup"
import { useSpeech } from "@/hooks/use-speech"

interface Message {
  id: number
  sender: "agent" | "user"
  text: string
  timestamp: number
  image?: string
}

interface ConversationStageProps {
  onNext: () => void
}

export function ConversationStage({ onNext }: ConversationStageProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [isComplete, setIsComplete] = useState(false)

  const agentGreeting = "Hi Muhammad Ali! I noticed you purchased our Premium Sneakers 2 months ago. How are you loving them?"
  const { isSpeaking } = useSpeech({
    text: agentGreeting,
    onComplete: () => {
      // Continue with conversation after initial greeting
    },
    maxDuration: 10,
    autoStart: true,
  })

  const conversationFlow = [
    {
      sender: "agent" as const,
      text: "Hi Muhammad Ali! 👋 I noticed you purchased our Premium Sneakers 2 months ago. How are you loving them?",
    },
    { sender: "user" as const, text: "They're amazing! Best purchase I've made." },
    {
      sender: "agent" as const,
      text: "That's wonderful! 🎉 Your style is impeccable. We just launched an exclusive collection that matches your sophisticated taste perfectly.",
    },
    { sender: "user" as const, text: "Tell me more! What do you have?" },
    {
      sender: "agent" as const,
      text: "Perfect! Let me show you our new premium pieces. First, check out this stunning Burberry Polo - it's a classic that complements your wardrobe beautifully.",
      image: "/chat1.png",
    },
    {
      sender: "agent" as const,
      text: "And here's our premium ribbed sweater - perfect for layering and versatile styling. Both are trending with customers like you!",
      image: "/chat2.png",
    },
    { sender: "user" as const, text: "These look incredible! I'm definitely interested." },
    {
      sender: "agent" as const,
      text: "Excellent! Based on your preferences, I'd recommend getting both in complementary colors. Ready to proceed?",
    },
    { sender: "user" as const, text: "Yes, let's do it! Add both to my order." },
    {
      sender: "agent" as const,
      text: "Perfect! I'm processing your order now. You'll receive a confirmation shortly. Thank you for shopping with us! 🎁",
    },
  ]

  useEffect(() => {
    let messageIndex = 0
    const interval = setInterval(() => {
      if (messageIndex < conversationFlow.length) {
        const currentMessage = conversationFlow[messageIndex]
        if (currentMessage && currentMessage.sender) {
          setMessages((prev) => [
            ...prev,
            {
              id: messageIndex,
              sender: currentMessage.sender,
              text: currentMessage.text,
              timestamp: Date.now(),
              image: currentMessage.image,
            },
          ])
        }
        messageIndex++
      } else {
        clearInterval(interval)
        setTimeout(() => setIsComplete(true), 800)
      }
    }, 1800)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-white">Personalized Conversation</h2>
        <p className="text-slate-400">AI agent engaging with customer...</p>
        {isSpeaking && (
          <p className="text-blue-400 text-sm flex items-center justify-center gap-1">
            <span>🎙️ AI Speaking</span>
            <span className="animate-bounce">•</span>
            <span className="animate-bounce delay-100">•</span>
            <span className="animate-bounce delay-200">•</span>
          </p>
        )}
      </div>

      <div className="grid md:grid-cols- gap-8 max-w-4xl mx-auto">
        {/* Phone Mockup */}
        <PhoneMockup title="Customer Chat">
          <div className="p-4 space-y-4 h-full flex flex-col">
            {/* User Profile Header */}

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto space-y-3">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === "agent" ? "justify-end" : "justify-start"} animate-fade-in`}
                >
                  <div
                    className={`max-w-48 ${
                      message.sender === "agent"
                        ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white"
                        : "bg-slate-700 text-slate-100"
                    } px-3 py-2 rounded-lg space-y-2 text-xs`}
                  >
                    {message.image && (
                      <div className="relative w-40 h-40 rounded overflow-hidden border border-white/20">
                        <Image src={message.image || "/placeholder.svg"} alt="Product" fill className="object-cover" />
                      </div>
                    )}
                    <p>{message.text}</p>
                  </div>
                </div>
              ))}

              {!isComplete && messages.length > 0 && (
                <div className="flex justify-start">
                  <div className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-3 py-2 rounded-lg">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-white rounded-full animate-bounce" />
                      <div
                        className="w-2 h-2 bg-white rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      />
                      <div
                        className="w-2 h-2 bg-white rounded-full animate-bounce"
                        style={{ animationDelay: "0.4s" }}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className="pt-4 border-t border-slate-700">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Type message..."
                  className="flex-1 bg-slate-700 text-white text-xs px-3 py-2 rounded border border-slate-600"
                  disabled
                />
                <button className="bg-blue-500 text-white px-3 py-2 rounded text-xs">Send</button>
              </div>
            </div>
          </div>
        </PhoneMockup>

        {/* Conversation Metrics */}
        <div className="space-y-4">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg p-6 border border-slate-700">
            <h3 className="text-white font-semibold mb-4">Conversation Metrics</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Messages Sent</span>
                <span className="text-white font-semibold">{messages.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Customer Sentiment</span>
                <span className="text-green-400">Very Positive</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Engagement Level</span>
                <span className="text-blue-400">Excellent</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Products Shown</span>
                <span className="text-cyan-400">2</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Purchase Intent</span>
                <span className="text-green-400">100%</span>
              </div>
            </div>
          </div>

          {isComplete && (
            <button
              onClick={onNext}
              className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300"
            >
              Proceed to Call
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
