import React, { useState, useEffect, useRef } from 'react'
import { Activity, ArrowRight, Dna, Flame, ShieldAlert, Sparkles, TrendingDown, TrendingUp, RefreshCw } from 'lucide-react'

const initialCards = [
  {
    id: 'epigenetic',
    title: 'Epigenetic Age',
    category: 'DNA METHYLATION CLOCK',
    score: '26.8',
    baseline: '31.4 Chronological',
    status: 'OPTIMIZED',
    delta: '-4.6 YRS',
    deltaType: 'positive',
    accentColor: '#CC5833',
    chartValues: [38, 35, 33, 30, 28, 26.8],
    details: 'Horvath multi-tissue biological age benchmark verified by deep bisulfite sequencing.',
    biomarkers: [
      { name: 'Telomere Length', val: '7.8 kb', status: 'Top 5%' },
      { name: 'CpG Methylation', val: '98.2%', status: 'Stable' },
    ]
  },
  {
    id: 'microbiome',
    title: 'Microbiome Score',
    category: '16S rRNA METAGENOMICS',
    score: '94.2',
    baseline: '68.0 Cohort Avg',
    status: 'SUPERIOR',
    delta: '+38.5%',
    deltaType: 'positive',
    accentColor: '#2E4036',
    chartValues: [60, 68, 74, 82, 89, 94.2],
    details: 'Akkermansia muciniphila & Faecalibacterium prausnitzii ratio in optimal longevity threshold.',
    biomarkers: [
      { name: 'Shannon Diversity', val: '4.82', status: 'Elite' },
      { name: 'Short-Chain Fatty Acids', val: '142 mmol/L', status: 'High' },
    ]
  },
  {
    id: 'cortisol',
    title: 'Cortisol Optimization',
    category: 'SALIVARY CAR RHYTHM',
    score: '11.4',
    baseline: '22.8 Dysregulated',
    status: 'BALANCED',
    delta: '-50.0%',
    deltaType: 'positive',
    accentColor: '#CC5833',
    chartValues: [24, 22, 19, 16, 13, 11.4],
    details: 'Blunted late-evening spikes with rapid morning awakening surge restored.',
    biomarkers: [
      { name: 'DHEA-S Ratio', val: '1:18', status: 'Youthful' },
      { name: 'CAR Peak Slope', val: '+52%', status: 'Calibrated' },
    ]
  }
]

export const DiagnosticShuffler = () => {
  const [cards, setCards] = useState(initialCards)
  const [isPaused, setIsPaused] = useState(false)
  const [manualCount, setManualCount] = useState(0)

  // Cycle vertically using unshift(pop()) logic
  const handleShuffle = () => {
    setCards((prev) => {
      const copy = [...prev]
      const last = copy.pop()
      copy.unshift(last)
      return copy
    })
    setManualCount((c) => c + 1)
  }

  useEffect(() => {
    if (isPaused) return
    const interval = setInterval(() => {
      handleShuffle()
    }, 3200)

    return () => clearInterval(interval)
  }, [isPaused, manualCount])

  return (
    <div 
      className="relative w-full h-[480px] sm:h-[490px] flex flex-col items-center justify-center select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Top clinical status header */}
      <div className="w-full flex items-center justify-between pb-3 px-2 text-xs font-mono text-moss/70">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-clay animate-ping" />
          <span className="uppercase tracking-wider font-semibold text-charcoal">Diagnostic Shuffler</span>
        </div>
        <button
          onClick={handleShuffle}
          type="button"
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-moss/5 hover:bg-moss/10 text-moss text-[11px] font-mono transition-colors"
          title="Manual cycle"
        >
          <RefreshCw className="w-3 h-3 text-clay" />
          <span>Rotate</span>
        </button>
      </div>

      {/* Overlapping Card Deck with spring cubic bezier transitions */}
      <div className="relative w-full flex-1 flex items-center justify-center">
        {cards.map((card, index) => {
          // Dynamic positioning & spring styling based on index (0 is front, 1 is mid, 2 is back)
          const isFront = index === 0
          const isMiddle = index === 1
          const isBack = index === 2

          let translateY = '0px'
          let scale = 1
          let zIndex = 30
          let opacity = 1
          let blur = '0px'

          if (isFront) {
            translateY = '0px'
            scale = 1
            zIndex = 30
            opacity = 1
            blur = '0px'
          } else if (isMiddle) {
            translateY = '-22px'
            scale = 0.94
            zIndex = 20
            opacity = 0.88
            blur = '0.5px'
          } else if (isBack) {
            translateY = '-44px'
            scale = 0.88
            zIndex = 10
            opacity = 0.72
            blur = '1px'
          }

          return (
            <div
              key={card.id}
              onClick={() => {
                if (!isFront) handleShuffle()
              }}
              style={{
                transform: `translateY(${translateY}) scale(${scale})`,
                zIndex,
                opacity,
                filter: `blur(${blur})`,
                transition: 'all 0.65s cubic-bezier(0.34, 1.56, 0.64, 1)',
              }}
              className={`absolute inset-x-0 mx-auto w-full max-w-[390px] rounded-[2rem] bg-white p-6 sm:p-7 shadow-clinical border border-moss/10 cursor-pointer overflow-hidden transition-all duration-700 ${
                isFront ? 'ring-1 ring-moss/15 shadow-clinical-hover' : 'hover:opacity-95'
              }`}
            >
              {/* Subtle top indicator bar */}
              <div className="flex items-center justify-between border-b border-moss/10 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <div 
                    className="w-2 h-2 rounded-full" 
                    style={{ backgroundColor: card.accentColor }} 
                  />
                  <span className="text-[10px] font-mono tracking-widest text-moss/70 font-semibold uppercase">
                    {card.category}
                  </span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cream text-moss font-medium border border-moss/10">
                  {card.status}
                </span>
              </div>

              {/* Title & Large Score readout */}
              <div className="flex items-baseline justify-between mb-2">
                <h4 className="font-sans font-bold text-xl sm:text-2xl text-charcoal tracking-tight">
                  {card.title}
                </h4>
                <div className="text-right">
                  <div className="flex items-baseline justify-end gap-1">
                    <span 
                      className="font-serif italic font-bold text-3xl sm:text-4xl leading-none"
                      style={{ color: card.accentColor }}
                    >
                      {card.score}
                    </span>
                    <span className="text-xs font-mono text-moss/60">idx</span>
                  </div>
                </div>
              </div>

              {/* Baseline comparison & delta */}
              <div className="flex items-center justify-between text-xs font-mono mb-4 text-moss/70 bg-cream/70 rounded-xl px-3 py-1.5 border border-moss/5">
                <span>Baseline: {card.baseline}</span>
                <span className="flex items-center gap-0.5 text-clay font-bold">
                  <TrendingDown className="w-3.5 h-3.5" />
                  {card.delta}
                </span>
              </div>

              {/* Mini Sparkline Visualization */}
              <div className="my-3 py-2 border-y border-moss/5">
                <div className="flex items-end justify-between h-8 gap-1.5 px-1">
                  {card.chartValues.map((val, idx) => {
                    const heightPercent = Math.min(100, Math.max(25, (val / 40) * 100))
                    return (
                      <div key={idx} className="flex-1 flex flex-col items-center gap-1 group/bar">
                        <div 
                          className="w-full rounded-t-sm transition-all duration-500"
                          style={{
                            height: `${heightPercent}%`,
                            backgroundColor: idx === card.chartValues.length - 1 ? card.accentColor : 'rgba(46, 64, 54, 0.2)'
                          }}
                        />
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Clinical Details */}
              <p className="text-xs font-sans text-charcoal/70 leading-relaxed line-clamp-2 mb-4">
                {card.details}
              </p>

              {/* Biomarker Telemetry Grid */}
              <div className="grid grid-cols-2 gap-2 pt-1 border-t border-moss/10">
                {card.biomarkers.map((bio, bIdx) => (
                  <div key={bIdx} className="bg-cream/40 rounded-lg p-2 border border-moss/5">
                    <span className="block text-[9px] font-mono text-moss/60 uppercase">{bio.name}</span>
                    <div className="flex items-center justify-between mt-0.5">
                      <span className="text-xs font-mono font-bold text-charcoal">{bio.val}</span>
                      <span className="text-[9px] font-mono text-clay">{bio.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      <div className="w-full flex items-center justify-center gap-1.5 pt-2">
        {cards.map((_, i) => (
          <button
            key={i}
            onClick={handleShuffle}
            aria-label={`Jump to diagnostic card ${i + 1}`}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              i === 0 ? 'w-6 bg-clay' : 'w-1.5 bg-moss/20 hover:bg-moss/40'
            }`}
          />
        ))}
      </div>
    </div>
  )
}

export default DiagnosticShuffler
