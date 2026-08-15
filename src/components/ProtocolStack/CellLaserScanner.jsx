import React, { useState, useEffect } from 'react'

const CELLS = [
  { id: 'c1', name: 'Macrophage M2', metric: 'Anti-Inflammatory', integrity: '98.4%', active: false },
  { id: 'c2', name: 'Stem Cell CD34+', metric: 'Pluripotent', integrity: '99.9%', active: false },
  { id: 'c3', name: 'Endothelial V2', metric: 'Nitric Oxide Flux', integrity: '96.2%', active: false },
  { id: 'c4', name: 'Cardiomyocyte', metric: 'Mitochondrial Density', integrity: '97.8%', active: false },
  { id: 'c5', name: 'Hepatocyte L1', metric: 'Phase II Detox', integrity: '99.1%', active: false },
  { id: 'c6', name: 'Neural Astrocyte', metric: 'Synaptic Support', integrity: '95.9%', active: false },
]

export const CellLaserScanner = () => {
  const [laserY, setLaserY] = useState(15) // percentage 0 to 100
  const [direction, setDirection] = useState(1) // 1 down, -1 up
  const [activeCellIndex, setActiveCellIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setLaserY((prev) => {
        let next = prev + direction * 1.5
        if (next >= 90) {
          setDirection(-1)
          next = 90
        } else if (next <= 10) {
          setDirection(1)
          next = 10
        }
        return next
      })
    }, 30)

    return () => clearInterval(interval)
  }, [direction])

  // Update active cell based on laser position
  useEffect(() => {
    const idx = Math.floor((laserY / 100) * CELLS.length)
    setActiveCellIndex(Math.min(CELLS.length - 1, Math.max(0, idx)))
  }, [laserY])

  return (
    <div className="relative w-full h-full min-h-[320px] rounded-2xl bg-charcoal/90 p-5 flex flex-col justify-between border border-white/10 overflow-hidden select-none">
      {/* Background Microscopic Grid Pattern */}
      <div className="absolute inset-0 cell-grid-pattern-dark opacity-40 pointer-events-none" />

      {/* Top Clinical Scanner Specs */}
      <div className="relative z-10 flex items-center justify-between pb-3 border-b border-white/10 text-[10px] font-mono text-white/60">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-clay animate-pulse" />
          <span className="text-white font-bold uppercase">Confocal Laser Cytometry</span>
        </div>
        <span className="text-clay font-semibold">λ = 488nm / 561nm</span>
      </div>

      {/* Cells Matrix */}
      <div className="relative z-10 my-auto py-2 grid grid-cols-3 gap-3">
        {CELLS.map((cell, idx) => {
          const isHighlighted = activeCellIndex === idx
          return (
            <div
              key={cell.id}
              className={`relative rounded-xl p-2.5 transition-all duration-300 border ${
                isHighlighted
                  ? 'bg-clay/20 border-clay shadow-glow-clay scale-105'
                  : 'bg-white/5 border-white/10 opacity-70'
              }`}
            >
              {/* Cell Graphic Icon */}
              <div className="flex items-center justify-between mb-1.5">
                <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                  isHighlighted ? 'border-clay bg-clay/30' : 'border-white/20 bg-white/10'
                }`}>
                  <div className={`w-2 h-2 rounded-full ${
                    isHighlighted ? 'bg-clay animate-ping' : 'bg-white/40'
                  }`} />
                </div>
                <span className="text-[9px] font-mono text-white/50">#{idx + 1}</span>
              </div>

              <p className={`font-sans text-xs font-bold truncate ${
                isHighlighted ? 'text-cream' : 'text-white/80'
              }`}>
                {cell.name}
              </p>
              <p className="text-[9px] font-mono text-white/50 truncate">
                {cell.metric}
              </p>

              <div className="mt-1 flex items-center justify-between text-[9px] font-mono">
                <span className="text-white/40">VIABILITY</span>
                <span className={isHighlighted ? 'text-clay font-bold' : 'text-white/70'}>
                  {cell.integrity}
                </span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Moving Laser Beam Element */}
      <div
        style={{
          top: `${laserY}%`,
          transition: 'top 0.05s linear',
        }}
        className="absolute left-0 right-0 z-20 pointer-events-none"
      >
        {/* Glowing laser line */}
        <div className="w-full h-0.5 bg-clay shadow-[0_0_12px_#CC5833,0_0_24px_#CC5833]" />
        {/* Scanning beam gradient fan */}
        <div className="w-full h-12 bg-gradient-to-t from-clay/25 to-transparent -translate-y-full" />
      </div>

      {/* Bottom Telemetry Ticker */}
      <div className="relative z-10 pt-2 border-t border-white/10 flex items-center justify-between text-[9px] font-mono text-white/50">
        <span>SCAN_POS: {Math.round(laserY * 8.4)} nm</span>
        <span>AUTOPHAGY FLUX: 94.8% OPTIMAL</span>
      </div>
    </div>
  )
}

export default CellLaserScanner
