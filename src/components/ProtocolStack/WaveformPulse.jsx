import React, { useState, useEffect } from 'react'
import { Heart, Activity, Zap } from 'lucide-react'

export const WaveformPulse = () => {
  const [bpm, setBpm] = useState(54)
  const [rmssd, setRmssd] = useState(88)

  useEffect(() => {
    // Subtle biological variation in HRV & BPM
    const interval = setInterval(() => {
      setBpm(52 + Math.floor(Math.random() * 5))
      setRmssd(86 + Math.floor(Math.random() * 6))
    }, 2800)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative w-full h-full min-h-[300px] rounded-2xl bg-white p-5 flex flex-col justify-between border border-moss/10 shadow-sm overflow-hidden select-none">
      {/* Background Medical Millimeter Grid */}
      <div 
        className="absolute inset-0 opacity-25 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(46, 64, 54, 0.15) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(46, 64, 54, 0.15) 1px, transparent 1px)
          `,
          backgroundSize: '16px 16px',
        }}
      />

      {/* Top Clinical Header */}
      <div className="relative z-10 flex items-center justify-between pb-2 border-b border-moss/10">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-clay/15 flex items-center justify-center text-clay">
            <Heart className="w-3.5 h-3.5 animate-pulse" />
          </div>
          <div>
            <span className="text-[11px] font-mono font-bold text-charcoal uppercase">
              Neuro-Vascular EKG / HRV
            </span>
            <span className="block text-[9px] font-mono text-moss/60">
              LEAD II AUTONOMIC MONITOR
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <span className="text-[9px] font-mono text-moss/60 block">RESTING HR</span>
            <span className="text-sm font-mono font-bold text-charcoal">{bpm} <span className="text-[10px] text-clay">BPM</span></span>
          </div>
          <div className="text-right pl-2 border-l border-moss/10">
            <span className="text-[9px] font-mono text-moss/60 block">HRV RMSSD</span>
            <span className="text-sm font-mono font-bold text-moss">{rmssd} <span className="text-[10px]">ms</span></span>
          </div>
        </div>
      </div>

      {/* Main EKG SVG Canvas with Path Stroke & Glow */}
      <div className="relative z-10 my-auto h-32 flex items-center overflow-hidden">
        <svg
          viewBox="0 0 500 120"
          className="w-full h-full"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="ekgGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#2E4036" stopOpacity="0.2" />
              <stop offset="60%" stopColor="#2E4036" stopOpacity="0.8" />
              <stop offset="85%" stopColor="#CC5833" stopOpacity="1" />
              <stop offset="100%" stopColor="#CC5833" stopOpacity="1" />
            </linearGradient>
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Isoelectric Baseline */}
          <line
            x1="0"
            y1="60"
            x2="500"
            y2="60"
            stroke="rgba(46, 64, 54, 0.15)"
            strokeWidth="1"
            strokeDasharray="4 4"
          />

          {/* Waveform Path (P-wave, Q-dip, R-spike, S-dip, T-wave) repeating sequence */}
          <path
            d="
              M 0 60
              L 40 60
              Q 50 50, 60 60
              L 80 60
              L 88 66
              L 100 10
              L 112 85
              L 120 60
              L 140 60
              Q 160 40, 180 60
              L 240 60
              Q 250 50, 260 60
              L 280 60
              L 288 66
              L 300 10
              L 312 85
              L 320 60
              L 340 60
              Q 360 40, 380 60
              L 440 60
              L 448 66
              L 460 10
              L 472 85
              L 480 60
              L 500 60
            "
            fill="none"
            stroke="url(#ekgGradient)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#glow)"
          />

          {/* Real-time sweeping cursor indicator */}
          <circle cx="460" cy="10" r="4" fill="#CC5833" className="animate-ping" />
          <circle cx="460" cy="10" r="3" fill="#CC5833" />
        </svg>
      </div>

      {/* Bottom Waveform Telemetry Strip */}
      <div className="relative z-10 pt-2 border-t border-moss/10 flex items-center justify-between text-[10px] font-mono text-moss/70">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          <span>QTc: 395ms (OPTIMAL)</span>
        </div>
        <span>AUTONOMIC VAGAL BALANCE: 0.94</span>
      </div>
    </div>
  )
}

export default WaveformPulse
