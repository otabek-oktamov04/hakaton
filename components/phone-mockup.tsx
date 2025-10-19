"use client"

import type React from "react"

interface PhoneMockupProps {
  children: React.ReactNode
  title?: string
}

export function PhoneMockup({ children, title }: PhoneMockupProps) {
  return (
    <div className="hidden lg:flex fixed right-0 top-40 h-[400px] flex-col items-end gap-4 justify-center pr-2 pointer-events-none z-30">
      {title && <h3 className="text-sm font-semibold text-slate-300 pr-2 pointer-events-auto">{title}</h3>}
      <div className="relative w-[400px] h-[700px] bg-black rounded-[2.5rem] border-[10px] border-slate-900 shadow-2xl overflow-hidden pointer-events-auto flex-shrink-0">
        {/* Phone bezel shine effect */}
        <div className="absolute inset-0 rounded-[2.5rem] border-[10px] border-transparent bg-gradient-to-br from-slate-600/20 via-transparent to-transparent pointer-events-none z-40" />

        {/* Screen content */}
        <div className="w-full h-full bg-gradient-to-b from-slate-900 to-slate-800 overflow-y-auto relative flex flex-col">
          {/* Status Bar */}
          <div className="flex justify-between items-center px-6 pt-2 pb-1 text-white text-xs font-semibold">
            <span>9:41</span>
            <div className="flex gap-1">
              <span>📶</span>
              <span>📡</span>
              <span>🔋</span>
            </div>
          </div>

          {/* Notch */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-48 h-8 bg-black rounded-b-3xl z-50 flex items-center justify-center">
            {/* Camera lens */}
            <div className="w-3 h-3 bg-black rounded-full border border-slate-700" />
          </div>

          {/* Dynamic Island style notch area - adds gap for notch */}
          <div className="h-6" />

          {/* Main content area */}
          <div className="flex-1 overflow-y-auto">{children}</div>

          {/* Home Indicator */}
          <div className="flex justify-center items-end pb-2">
            <div className="w-32 h-1 bg-white rounded-full opacity-30" />
          </div>
        </div>
      </div>
    </div>
  )
}
