import React, { useState, useEffect, useRef } from 'react'
import { Terminal, Cpu, Radio, ShieldCheck, Zap, Pause, Play, CheckCircle2 } from 'lucide-react'

const TELEMETRY_STREAMS = [
  {
    category: 'CHRONO-BIOLOGY',
    text: 'Optimizing Circadian Rhythm & Melatonin Onset Curve...',
    telemetry: 'PHASE_SHIFT: +42min | LUX_TARGET: 10,000lx @ 07:15',
    status: 'CONVERGED',
  },
  {
    category: 'EPIGENETIC ENGINE',
    text: 'Sequencing 28,400 CpG Island Methylation Sites...',
    telemetry: 'FIDELITY: 99.98% | ACCELERATION_INDEX: 0.81x',
    status: 'ANALYZING',
  },
  {
    category: 'METABOLIC TELEMETRY',
    text: 'Calibrating Mitochondrial NAD+ Biosynthesis Flux...',
    telemetry: 'ATP_YIELD: +18.4% | OXPHOS_EFFICIENCY: OPTIMAL',
    status: 'BALANCED',
  },
  {
    category: 'NEURO-AUTONOMIC',
    text: 'Regulating Vagal Tone & High-Frequency HRV Synchrony...',
    telemetry: 'RMSSD: 84ms (+16ms) | SYMPATHO-VAGAL: 0.92',
    status: 'ACTIVE',
  },
  {
    category: 'CELLULAR LONGEVITY',
    text: 'Formulating Autophagy & Senolytic Clearance Cadence...',
    telemetry: 'SENESCENT_LOAD: -22% | LYSOSOME_ACTIVITY: PEAK',
    status: 'SCHEDULED',
  },
]

export const TelemetryTypewriter = () => {
  const [currentStreamIndex, setCurrentStreamIndex] = useState(0)
  const [displayedText, setDisplayedText] = useState('')
  const [isTyping, setIsTyping] = useState(true)
  const [history, setHistory] = useState([
    {
      time: '10:38:12.402',
      tag: 'TELOMERE',
      msg: 'Base pairs integrity confirmed at 7.84 kb.',
    },
    {
      time: '10:38:14.881',
      tag: 'GLUCOSE',
      msg: 'Postprandial peak dampened to 112 mg/dL.',
    }
  ])
  const [isPaused, setIsPaused] = useState(false)

  const activeStream = TELEMETRY_STREAMS[currentStreamIndex]

  useEffect(() => {
    if (isPaused) return

    let charIndex = 0
    setDisplayedText('')
    setIsTyping(true)

    const targetText = activeStream.text

    const typeInterval = setInterval(() => {
      if (charIndex < targetText.length) {
        setDisplayedText(targetText.slice(0, charIndex + 1))
        charIndex++
      } else {
        clearInterval(typeInterval)
        setIsTyping(false)

        // Pause at completion, push to history, and transition to next stream
        const timeout = setTimeout(() => {
          const now = new Date()
          const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}.${String(now.getMilliseconds()).padStart(3, '0')}`
          
          setHistory((prev) => [
            {
              time: timeStr,
              tag: activeStream.category.split(' ')[0],
              msg: activeStream.text,
            },
            ...prev.slice(0, 3)
          ])

          setCurrentStreamIndex((prev) => (prev + 1) % TELEMETRY_STREAMS.length)
        }, 2200)

        return () => clearTimeout(timeout)
      }
    }, 38)

    return () => clearInterval(typeInterval)
  }, [currentStreamIndex, isPaused])

  return (
    <div className="relative w-full h-full min-h-[480px] rounded-[2rem] bg-charcoal text-cream p-6 sm:p-8 flex flex-col justify-between shadow-clinical border border-white/10 overflow-hidden select-none">
      {/* Background Subtle Grid & Radar Glow */}
      <div className="absolute inset-0 cell-grid-pattern-dark opacity-30 pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-60 h-60 rounded-full bg-moss/30 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-60 h-60 rounded-full bg-clay/20 blur-3xl pointer-events-none" />

      {/* Top Telemetry Header */}
      <div className="relative z-10 flex items-center justify-between pb-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center">
            <span className="w-2.5 h-2.5 rounded-full bg-clay animate-ping absolute" />
            <span className="w-2.5 h-2.5 rounded-full bg-clay relative" />
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] font-mono tracking-widest text-cream uppercase font-bold flex items-center gap-1.5">
              <span>Neural Stream</span>
              <span className="text-clay font-normal">:: LIVE FEED</span>
            </span>
            <span className="text-[9px] font-mono text-white/40">RX_FREQ: 2.40 GHz | BITRATE: 1.2 GB/s</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[10px] font-mono text-white/70">
            CH: {String(currentStreamIndex + 1).padStart(2, '0')}/05
          </span>
          <button
            type="button"
            onClick={() => setIsPaused(!isPaused)}
            className="p-1 rounded-md bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-colors"
            title={isPaused ? "Resume feed" : "Pause feed"}
          >
            {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Main Center Terminal Feed (Telemetry Typewriter) */}
      <div className="relative z-10 my-auto py-6">
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-clay/15 border border-clay/30 text-[10px] font-mono text-clay mb-3 font-semibold uppercase tracking-wider">
          <Cpu className="w-3 h-3" />
          <span>{activeStream.category}</span>
        </div>

        {/* Live typed sentence with blinking clay cursor */}
        <div className="min-h-[72px] sm:min-h-[84px] flex items-start">
          <p className="font-mono text-lg sm:text-2xl text-cream font-medium leading-snug tracking-tight">
            {displayedText}
            {/* Blinking clay cursor */}
            <span className="inline-block w-2.5 h-5 sm:h-6 ml-1 bg-clay align-middle animate-blink shadow-glow-clay" />
          </p>
        </div>

        {/* Real-time telemetry readout bar */}
        <div className="mt-4 p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between font-mono text-xs text-white/70">
          <span className="text-[11px] text-white/60 tracking-wider truncate mr-2">
            {activeStream.telemetry}
          </span>
          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-moss text-cream">
            {activeStream.status}
          </span>
        </div>
      </div>

      {/* Bottom Historical Stream Log */}
      <div className="relative z-10 pt-4 border-t border-white/10">
        <div className="flex items-center justify-between text-[10px] font-mono text-white/40 mb-2">
          <span>BUFFERED TELEMETRY LOG</span>
          <span>LATENCY: 12ms</span>
        </div>
        <div className="space-y-1.5 font-mono text-[11px]">
          {history.map((item, idx) => (
            <div key={idx} className="flex items-center gap-2 text-white/50 hover:text-white/80 transition-colors">
              <span className="text-white/30 text-[10px]">{item.time}</span>
              <span className="text-clay/80 text-[10px] font-semibold">[{item.tag}]</span>
              <span className="truncate flex-1">{item.msg}</span>
              <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0 opacity-80" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default TelemetryTypewriter
