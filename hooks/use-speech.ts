"use client"

import { useEffect, useRef, useState } from "react"

interface UseSpeechProps {
  text: string
  onComplete?: () => void
  maxDuration?: number // in seconds
  autoStart?: boolean
}

export function useSpeech({ text, onComplete, maxDuration = 10, autoStart = true }: UseSpeechProps) {
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [isSupported, setIsSupported] = useState(false)
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    const supported = typeof window !== "undefined" && "speechSynthesis" in window
    setIsSupported(supported)
  }, [])

  const speak = () => {
    if (!isSupported || !text) return

    // Cancel any existing speech
    window.speechSynthesis.cancel()

    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = 1
    utterance.pitch = 1
    utterance.volume = 1

    utterance.onstart = () => {
      setIsSpeaking(true)
    }

    utterance.onend = () => {
      setIsSpeaking(false)
      onComplete?.()
    }

    utterance.onerror = () => {
      setIsSpeaking(false)
      onComplete?.()
    }

    utteranceRef.current = utterance
    window.speechSynthesis.speak(utterance)

    // Set max duration timeout
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    timeoutRef.current = setTimeout(() => {
      window.speechSynthesis.cancel()
      setIsSpeaking(false)
      onComplete?.()
    }, maxDuration * 1000)
  }

  const stop = () => {
    window.speechSynthesis.cancel()
    setIsSpeaking(false)
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
  }

  useEffect(() => {
    if (autoStart && isSupported && text) {
      speak()
    }

    return () => {
      stop()
    }
  }, [text, isSupported, autoStart])

  return {
    isSpeaking,
    isSupported,
    speak,
    stop,
  }
}
