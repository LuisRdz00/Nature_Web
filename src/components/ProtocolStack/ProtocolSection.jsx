import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Dna, Activity, Zap, CheckCircle2, ArrowUpRight, Shield, Layers, Microscope } from 'lucide-react'
import DoubleHelixGear from './DoubleHelixGear'
import CellLaserScanner from './CellLaserScanner'
import WaveformPulse from './WaveformPulse'
import MagneticButton from '../ui/MagneticButton'

gsap.registerPlugin(ScrollTrigger)

const PROTOCOL_CARDS = [
  {
    id: 'layer-01',
    step: '01 / ARCHITECTURE',
    title: 'Epigenetic Sequencing & Deep Multi-Omics',
    subtitle: 'High-Resolution Molecular Architecture',
    description: 'We map 28,000+ DNA methylation markers, whole-exome genomic variants, and transcriptomic decay patterns to establish your baseline biological velocity.',
    tags: ['NextGen Bisulfite Seq', 'Telomere Biology', 'CpG Methylation Clock', 'Transcriptomics'],
    metrics: [
      { label: 'Sequencing Depth', value: '100x WES' },
      { label: 'Accuracy Index', value: '99.98%' },
      { label: 'Intervention Horizon', value: '10-15 Yrs' },
    ],
    bgClass: 'bg-cream text-charcoal border-moss/20',
    component: DoubleHelixGear,
  },
  {
    id: 'layer-02',
    step: '02 / INTERCEPTION',
    title: 'Cellular Restoration & Senolytic Clearance',
    subtitle: 'Targeted Mitochondrial & Autophagic Rejuvenation',
    description: 'Autonomous protocol delivery targeting cellular senescence, mitochondrial NAD+ salvage pathways, and selective senolytic clearance to revitalize microvascular beds.',
    tags: ['Peptide Bioregulators', 'Targeted Senolytics', 'Mitochondrial Biogenesis', 'Exosome Therapy'],
    metrics: [
      { label: 'Senescent Clearance', value: '-38.4%' },
      { label: 'ATP Bio-Flux', value: '+42.0%' },
      { label: 'Membrane Elasticity', value: 'Top 1%' },
    ],
    bgClass: 'bg-charcoal text-cream border-white/10',
    component: CellLaserScanner,
  },
  {
    id: 'layer-03',
    step: '03 / CALIBRATION',
    title: 'Neuro-Autonomic & Circadian Mastery',
    subtitle: 'Vagal Tone & Endocrine Peak Calibration',
    description: 'Closed-loop telemetry continuously adjusts your circadian light timing, peptide administration, and autonomic recovery to sustain deep restorative states.',
    tags: ['Continuous HRV Lead II', 'Cortisol Awakening Curve', 'Deep Sleep REM Boost', 'Vagal Modulation'],
    metrics: [
      { label: 'HRV RMSSD', value: '88ms Baseline' },
      { label: 'Deep Sleep Ratio', value: '+45min/Night' },
      { label: 'Vascular Ageing', value: 'Reversed' },
    ],
    bgClass: 'bg-moss text-cream border-clay/30',
    component: WaveformPulse,
  },
]

export const ProtocolSection = () => {
  const containerRef = useRef(null)
  const cardsContainerRef = useRef(null)
  const cardRefs = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = cardRefs.current.filter(Boolean)

      // GSAP Sticky Stacking animation
      cards.forEach((card, index) => {
        if (index < cards.length - 1) {
          const nextCard = cards[index + 1]

          gsap.to(card, {
            scale: 0.9,
            filter: 'blur(20px)',
            opacity: 0.5,
            ease: 'none',
            scrollTrigger: {
              trigger: nextCard,
              start: 'top 85%',
              end: 'top 20%',
              scrub: true,
            },
          })
        }
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section 
      id="protocol" 
      ref={containerRef}
      className="relative w-full py-24 sm:py-32 px-6 sm:px-12 lg:px-20 bg-cream text-charcoal overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 sm:mb-24">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-moss/10 text-moss text-xs font-mono tracking-wider font-semibold mb-4">
            <Layers className="w-3.5 h-3.5 text-clay" />
            <span>STICKY STACKING ARCHIVE</span>
          </div>

          <h2 className="font-sans font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-cinematic text-charcoal uppercase leading-[1.05]">
            The Protocol Stack. <br />
            <span className="font-serif italic font-normal text-clay lowercase text-4xl sm:text-6xl lg:text-7xl">
              three tiers of biological mastery.
            </span>
          </h2>

          <p className="mt-5 text-base sm:text-lg text-charcoal/70 max-w-2xl font-light leading-relaxed">
            Scroll to experience our precision longevity stack. As each phase unfolds, previous layers integrate into your permanent biological baseline.
          </p>
        </div>

        {/* Sticky Stacking Cards Stack */}
        <div ref={cardsContainerRef} className="space-y-12 sm:space-y-16">
          {PROTOCOL_CARDS.map((card, idx) => {
            const ArtifactComponent = card.component

            return (
              <div
                key={card.id}
                ref={(el) => (cardRefs.current[idx] = el)}
                className={`sticky top-24 sm:top-28 w-full rounded-[2.5rem] sm:rounded-[3rem] p-8 sm:p-12 lg:p-14 shadow-clinical border transition-all duration-300 will-change-transform ${card.bgClass}`}
                style={{
                  minHeight: '520px',
                  zIndex: idx + 1,
                }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  {/* Left Column: Clinical Specs & Copy */}
                  <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                    <div>
                      {/* Step Indicator Pill */}
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/10 backdrop-blur-sm text-xs font-mono font-bold tracking-widest uppercase mb-4">
                        <span className="w-2 h-2 rounded-full bg-clay" />
                        <span>{card.step}</span>
                      </div>

                      <h3 className="font-sans font-extrabold text-2xl sm:text-4xl lg:text-4xl tracking-tight leading-tight">
                        {card.title}
                      </h3>
                      
                      <p className="font-serif italic text-lg sm:text-xl text-clay mt-1">
                        {card.subtitle}
                      </p>

                      <p className="mt-4 text-sm sm:text-base opacity-80 leading-relaxed font-sans font-light max-w-xl">
                        {card.description}
                      </p>
                    </div>

                    {/* Taxonomy Tags */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {card.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full text-xs font-mono border border-current/15 bg-black/5 opacity-90"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Metrics Telemetry Row */}
                    <div className="grid grid-cols-3 gap-3 pt-6 border-t border-current/15">
                      {card.metrics.map((m, mIdx) => (
                        <div key={mIdx}>
                          <span className="block text-[10px] font-mono opacity-60 uppercase">
                            {m.label}
                          </span>
                          <span className="text-base sm:text-xl font-mono font-bold">
                            {m.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Column: Live Unique Animation Artifact */}
                  <div className="lg:col-span-5 flex items-center justify-center">
                    <div className="w-full max-w-md rounded-2xl p-2 bg-black/5 border border-current/10 shadow-inner">
                      <ArtifactComponent />
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ProtocolSection
