import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Sparkles, Layers, Cpu, Compass, Activity, ArrowUpRight } from 'lucide-react'
import DiagnosticShuffler from './DiagnosticShuffler'
import TelemetryTypewriter from './TelemetryTypewriter'
import AdaptiveScheduler from './AdaptiveScheduler'

gsap.registerPlugin(ScrollTrigger)

export const FeaturesSection = () => {
  const sectionRef = useRef(null)
  const headerRef = useRef(null)
  const cardsRef = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header reveal animation
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1.0,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 85%',
          },
        }
      )

      // Staggered cards entrance
      gsap.fromTo(
        cardsRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section 
      id="features" 
      ref={sectionRef}
      className="relative w-full py-24 sm:py-32 px-6 sm:px-12 lg:px-20 bg-cream text-charcoal overflow-hidden"
    >
      {/* Background Subtle Cell Grid Texture */}
      <div className="absolute inset-0 cell-grid-pattern opacity-40 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div ref={headerRef} className="max-w-3xl mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-moss/10 text-moss text-xs font-mono tracking-wider font-semibold mb-4">
            <Activity className="w-3.5 h-3.5 text-clay" />
            <span>CLINICAL MICRO-UI INSTRUMENTATION</span>
          </div>

          <h2 className="font-sans font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-cinematic text-charcoal uppercase leading-[1.05]">
            Precision Telemetry. <br />
            <span className="font-serif italic font-normal text-clay lowercase text-4xl sm:text-6xl lg:text-7xl">
              functional bio-artifacts.
            </span>
          </h2>

          <p className="mt-5 text-base sm:text-lg text-charcoal/70 max-w-2xl font-light leading-relaxed">
            We abandon static informational cards in favor of live computational artifacts. 
            Real-time multi-omic analysis, autonomous regimen scheduling, and streaming biological telemetry.
          </p>
        </div>

        {/* 3-Column Micro-UI Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-10">
          {/* Card 1: Diagnostic Shuffler */}
          <div 
            ref={(el) => (cardsRef.current[0] = el)}
            className="flex flex-col h-full"
          >
            <DiagnosticShuffler />
          </div>

          {/* Card 2: Neural Stream Telemetry Typewriter */}
          <div 
            ref={(el) => (cardsRef.current[1] = el)}
            className="flex flex-col h-full"
          >
            <TelemetryTypewriter />
          </div>

          {/* Card 3: Adaptive Regimen Scheduler */}
          <div 
            ref={(el) => (cardsRef.current[2] = el)}
            className="flex flex-col h-full"
          >
            <AdaptiveScheduler />
          </div>
        </div>

        {/* Telemetry Summary Ticker below cards */}
        <div className="mt-14 p-4 sm:p-6 rounded-[2rem] bg-moss text-cream flex flex-col md:flex-row items-center justify-between gap-4 shadow-clinical border border-moss-700">
          <div className="flex items-center gap-4 text-xs font-mono">
            <span className="w-2.5 h-2.5 rounded-full bg-clay animate-pulse" />
            <span className="text-white/80">ALGORITHM SPEC: NURA-BIO-v4.2</span>
            <span className="hidden sm:inline text-white/30">|</span>
            <span className="hidden sm:inline text-clay font-bold">144 BIOMARKERS CONTINUOUSLY MONITORED</span>
          </div>

          <a 
            href="#protocol" 
            className="flex items-center gap-2 text-xs font-sans font-semibold text-cream hover:text-clay transition-colors"
          >
            <span>Learn about our full-spectrum protocol stack</span>
            <ArrowUpRight className="w-4 h-4 text-clay" />
          </a>
        </div>
      </div>
    </section>
  )
}

export default FeaturesSection
