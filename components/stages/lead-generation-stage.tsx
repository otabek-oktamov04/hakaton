"use client"

import { useEffect, useState } from "react"

interface LeadGenerationStageProps {
  onNext: () => void
}

export function LeadGenerationStage({ onNext }: LeadGenerationStageProps) {
  const [leadCreated, setLeadCreated] = useState(false)
  const [assignedSalesRep, setAssignedSalesRep] = useState("")

  useEffect(() => {
    setTimeout(() => {
      setLeadCreated(true)
      setAssignedSalesRep("Otabek")
    }, 1500)
  }, [])

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-white">Lead Created & Assigned</h2>
        <p className="text-slate-400">Ready-to-buy customer handed off to sales team</p>
      </div>

      {/* Lead Card */}
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg p-8 border border-slate-700 max-w-2xl mx-auto">
        <div className="space-y-6">
          {/* Lead Status */}
          <div className="flex items-center justify-between pb-6 border-b border-slate-700">
            <div>
              <h3 className="text-2xl font-bold text-white">Muhammad Ali</h3>
              <p className="text-slate-400">Premium Customer • High-Value Lead</p>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/20 border border-green-500/50 rounded-full">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-green-400 font-semibold">Active Lead</span>
            </div>
          </div>

          {/* Customer Profile */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h4 className="text-slate-300 font-semibold mb-3">Customer Profile</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-400">Email</span>
                  <span className="text-white">muhammad.ali@email.com</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Phone</span>
                  <span className="text-white">+1 (555) 123-4567</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Location</span>
                  <span className="text-white">Samarkand, Uzbekistan</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Lifetime Value</span>
                  <span className="text-green-400 font-semibold">$2,450</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-slate-300 font-semibold mb-3">Purchase Behavior</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-400">Total Orders</span>
                  <span className="text-white">8</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Avg Order Value</span>
                  <span className="text-white">$306.25</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Engagement Rate</span>
                  <span className="text-blue-400">95%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Conversion Rate</span>
                  <span className="text-green-400">100%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Sales Assignment */}
          {leadCreated && (
            <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 space-y-3">
              <h4 className="text-blue-300 font-semibold">Assigned to Sales Team</h4>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold">
                  SJ
                </div>
                <div>
                  <p className="text-white font-semibold">{assignedSalesRep}</p>
                  <p className="text-blue-300 text-sm">Senior Sales Representative</p>
                </div>
              </div>
              <p className="text-blue-300 text-sm">
                ✓ Lead notification sent
                <br />✓ Customer profile shared
                <br />✓ Ready for follow-up
              </p>
            </div>
          )}

          {/* Lead Insights */}
          <div className="grid md:grid-cols-3 gap-4 pt-4 border-t border-slate-700">
            <div className="bg-slate-800/50 rounded p-4 text-center">
              <div className="text-2xl font-bold text-blue-400">$369.97</div>
              <p className="text-slate-400 text-xs mt-2">Today's Order Value</p>
            </div>
            <div className="bg-slate-800/50 rounded p-4 text-center">
              <div className="text-2xl font-bold text-green-400">8</div>
              <p className="text-slate-400 text-xs mt-2">Total Purchases</p>
            </div>
            <div className="bg-slate-800/50 rounded p-4 text-center">
              <div className="text-2xl font-bold text-cyan-400">95%</div>
              <p className="text-slate-400 text-xs mt-2">Engagement Score</p>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-center gap-4 pt-4">
        <button
          onClick={onNext}
          className="px-8 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300"
        >
          Complete Campaign
        </button>
      </div>
    </div>
  )
}
