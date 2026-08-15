import React, { useState, useEffect, useRef } from 'react'
import { Calendar, Check, Clock, Sparkles, Sliders, Shield, ArrowRight, MousePointer } from 'lucide-react'

const DAYS = [
  { id: 'sun', label: 'S', name: 'Sun', protocol: 'Deep Fasting (18h)', dose: 'Autophagy Induction', active: false },
  { id: 'mon', label: 'M', name: 'Mon', protocol: 'NAD+ IV Precursor', dose: '500mg Infusion', active: true },
  { id: 'tue', label: 'T', name: 'Tue', protocol: 'Cold Shock / Sauna', dose: '4x Contrast Cycles', active: false },
  { id: 'wed', label: 'W', name: 'Wed', protocol: 'Hyperbaric O₂ (HBOT)', dose: '2.0 ATA / 60min', active: false },
  { id: 'thu', label: 'T', name: 'Thu', protocol: 'Zone 2 Mitochondrial', dose: '45min Lactate <2.0', active: true },
  { id: 'fri', label: 'F', name: 'Fri', protocol: 'Epigenetic Peptide Stack', dose: 'Epitalon + GHK-Cu', active: false },
  { id: 'sat', label: 'S', name: 'Sat', protocol: 'Neuro-Vagal Reset', dose: 'Breathwork & HRV', active: false },
]

export const AdaptiveScheduler = () => {
  const [days, setDays] = useState(DAYS)
  const [activeDayIndex, setActiveDayIndex] = useState(3) // Wednesday
  const [isSaved, setIsSaved] = useState(false)
  const [cursorPos, setCursorPos] = useState({ x: 300, y: 380, opacity: 0, scale: 1 })
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  const containerRef = useRef(null)
  const dayRefs = useRef([])
  const saveBtnRef = useRef(null)

  // Autonomous Mock Cursor sequence
  useEffect(() => {
    if (!isAutoPlaying) return

    let isMounted = true

    const runCursorAnimation = async () => {
      while (isMounted && isAutoPlaying) {
        // Step 1: Initial state - enter from bottom
        setCursorPos({ x: 280, y: 360, opacity: 0, scale: 1 })
        await new Promise((r) => setTimeout(r, 600))
        if (!isMounted) break

        // Step 2: Fade in & move towards Wednesday (index 3)
        const wedElem = dayRefs.current[3]
        if (wedElem && containerRef.current) {
          const cRect = containerRef.current.getBoundingClientRect()
          const dRect = wedElem.getBoundingClientRect()
          const targetX = dRect.left - cRect.left + dRect.width / 2
          const targetY = dRect.top - cRect.top + dRect.height / 2

          setCursorPos({ x: targetX, y: targetY, opacity: 1, scale: 1 })
          await new Promise((r) => setTimeout(r, 900))
          if (!isMounted) break

          // Step 3: Click down on Wednesday
          setCursorPos((prev) => ({ ...prev, scale: 0.75 }))
          await new Promise((r) => setTimeout(r, 200))
          if (!isMounted) break

          // Activate Wednesday
          setDays((prev) =>
            prev.map((d, i) => (i === 3 ? { ...d, active: !d.active } : d))
          )
          setActiveDayIndex(3)
          setCursorPos((prev) => ({ ...prev, scale: 1 }))
          await new Promise((r) => setTimeout(r, 500))
          if (!isMounted) break
        }

        // Step 4: Move towards Friday (index 5)
        const friElem = dayRefs.current[5]
        if (friElem && containerRef.current) {
          const cRect = containerRef.current.getBoundingClientRect()
          const dRect = friElem.getBoundingClientRect()
          const targetX = dRect.left - cRect.left + dRect.width / 2
          const targetY = dRect.top - cRect.top + dRect.height / 2

          setCursorPos({ x: targetX, y: targetY, opacity: 1, scale: 1 })
          await new Promise((r) => setTimeout(r, 850))
          if (!isMounted) break

          // Click down on Friday
          setCursorPos((prev) => ({ ...prev, scale: 0.75 }))
          await new Promise((r) => setTimeout(r, 200))
          if (!isMounted) break

          setDays((prev) =>
            prev.map((d, i) => (i === 5 ? { ...d, active: true } : d))
          )
          setActiveDayIndex(5)
          setCursorPos((prev) => ({ ...prev, scale: 1 }))
          await new Promise((r) => setTimeout(r, 500))
          if (!isMounted) break
        }

        // Step 5: Move to "Save / Deploy Protocol" button
        const saveElem = saveBtnRef.current
        if (saveElem && containerRef.current) {
          const cRect = containerRef.current.getBoundingClientRect()
          const sRect = saveElem.getBoundingClientRect()
          const targetX = sRect.left - cRect.left + sRect.width / 2
          const targetY = sRect.top - cRect.top + sRect.height / 2

          setCursorPos({ x: targetX, y: targetY, opacity: 1, scale: 1 })
          await new Promise((r) => setTimeout(r, 900))
          if (!isMounted) break

          // Click Save button
          setCursorPos((prev) => ({ ...prev, scale: 0.75 }))
          await new Promise((r) => setTimeout(r, 220))
          if (!isMounted) break

          setIsSaved(true)
          setCursorPos((prev) => ({ ...prev, scale: 1 }))
          await new Promise((r) => setTimeout(r, 700))
          if (!isMounted) break

          // Step 6: Fade out cursor
          setCursorPos((prev) => ({ ...prev, opacity: 0 }))
          await new Promise((r) => setTimeout(r, 1500))
          if (!isMounted) break

          // Reset saved state for next loop
          setIsSaved(false)
          await new Promise((r) => setTimeout(r, 800))
        }
      }
    }

    runCursorAnimation()

    return () => {
      isMounted = false
    }
  }, [isAutoPlaying])

  const toggleDay = (idx) => {
    setActiveDayIndex(idx)
    setDays((prev) =>
      prev.map((d, i) => (i === idx ? { ...d, active: !d.active } : d))
    )
  }

  const selectedDay = days[activeDayIndex]

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
      className="relative w-full h-full min-h-[480px] rounded-[2rem] bg-white text-charcoal p-6 sm:p-8 flex flex-col justify-between shadow-clinical border border-moss/10 overflow-hidden select-none"
    >
      {/* Top Clinical Header */}
      <div className="flex items-center justify-between pb-4 border-b border-moss/10">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-moss/10 flex items-center justify-center text-moss">
            <Calendar className="w-4 h-4 text-clay" />
          </div>
          <div>
            <h4 className="font-sans font-bold text-base sm:text-lg text-charcoal tracking-tight">
              Adaptive Regimen
            </h4>
            <p className="text-[10px] font-mono text-moss/70 uppercase">
              Autonomous Protocol Scheduler
            </p>
          </div>
        </div>

        <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold bg-cream text-moss border border-moss/10">
          WEEKLY SYNC
        </span>
      </div>

      {/* Weekly Grid (S M T W T F S) */}
      <div className="my-auto py-4">
        <div className="flex items-center justify-between text-xs font-mono text-moss/60 mb-2">
          <span>SELECT DAY INTERVAL</span>
          <span>CYCLE: 7-DAY WAVE</span>
        </div>

        <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
          {days.map((day, idx) => {
            const isCurrentFocus = activeDayIndex === idx
            return (
              <button
                key={day.id}
                ref={(el) => (dayRefs.current[idx] = el)}
                type="button"
                onClick={() => toggleDay(idx)}
                className={`relative flex flex-col items-center justify-center py-3 sm:py-3.5 rounded-2xl transition-all duration-300 font-mono text-xs font-semibold ${
                  day.active
                    ? 'bg-moss text-cream shadow-sm'
                    : isCurrentFocus
                    ? 'bg-cream text-charcoal ring-1 ring-clay/50'
                    : 'bg-cream/60 text-charcoal/70 hover:bg-cream'
                }`}
              >
                {/* Active indicator dot */}
                {day.active && (
                  <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-clay" />
                )}
                <span className="text-sm font-sans font-bold">{day.label}</span>
                <span className="text-[9px] opacity-60 mt-0.5">{day.name}</span>
              </button>
            )
          })}
        </div>

        {/* Dynamic Detail Card for currently selected day */}
        <div className="mt-4 p-4 rounded-2xl bg-cream/70 border border-moss/10 transition-all duration-500">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] font-mono tracking-wider font-semibold text-clay uppercase">
              {selectedDay.name} PROTOCOL TARGET
            </span>
            <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
              selectedDay.active ? 'bg-moss text-cream' : 'bg-charcoal/10 text-charcoal/60'
            }`}>
              {selectedDay.active ? 'ACTIVE IN SCHEDULE' : 'INACTIVE'}
            </span>
          </div>

          <p className="font-sans font-bold text-base text-charcoal">
            {selectedDay.protocol}
          </p>
          <div className="flex items-center gap-1.5 mt-1 text-xs font-mono text-moss/80">
            <Clock className="w-3 h-3 text-clay" />
            <span>{selectedDay.dose}</span>
          </div>
        </div>
      </div>

      {/* Save & Deploy Protocol Button */}
      <div className="pt-3 border-t border-moss/10 flex items-center justify-between">
        <div className="text-[11px] font-mono text-moss/60">
          {days.filter((d) => d.active).length} of 7 Days Active
        </div>

        <button
          ref={saveBtnRef}
          type="button"
          onClick={() => {
            setIsSaved(true)
            setTimeout(() => setIsSaved(false), 2000)
          }}
          className={`relative px-5 py-2.5 rounded-full font-sans text-xs font-semibold tracking-wide transition-all duration-300 flex items-center gap-2 ${
            isSaved
              ? 'bg-emerald-600 text-white scale-95 shadow-md'
              : 'bg-moss text-cream hover:bg-clay shadow-clinical'
          }`}
        >
          {isSaved ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>Protocol Synced!</span>
            </>
          ) : (
            <>
              <span>Deploy Regimen</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </>
          )}
        </button>
      </div>

      {/* Autonomous Animated Vector SVG Cursor */}
      <div
        style={{
          transform: `translate(${cursorPos.x}px, ${cursorPos.y}px) scale(${cursorPos.scale})`,
          opacity: cursorPos.opacity,
          transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease',
        }}
        className="pointer-events-none absolute top-0 left-0 z-50 -translate-x-1 -translate-y-1 will-change-transform"
      >
        <div className="relative">
          {/* Custom SVG Precision Cursor */}
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="drop-shadow-lg"
          >
            <path
              d="M3 3L10.07 20.97L13.58 13.58L20.97 10.07L3 3Z"
              fill="#CC5833"
              stroke="#FFFFFF"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </svg>
          {/* Cursor Pulse Badge */}
          <span className="absolute -bottom-1 -right-2 px-1.5 py-0.5 rounded bg-charcoal text-cream text-[8px] font-mono tracking-tight whitespace-nowrap shadow-sm">
            AUTO-SYNC
          </span>
        </div>
      </div>
    </div>
  )
}

export default AdaptiveScheduler
