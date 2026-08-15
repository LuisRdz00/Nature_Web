import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ArrowDown, Dna, Activity, ShieldCheck, Sparkles, Binary } from 'lucide-react'
import MagneticButton from './ui/MagneticButton'

export const Hero = () => {
  const containerRef = useRef(null)
  const badgeRef = useRef(null)
  const titleLine1Ref = useRef(null)
  const titleLine2Ref = useRef(null)
  const descRef = useRef(null)
  const ctaRef = useRef(null)
  const telemetryRef = useRef(null)
  const bgImageRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Subtle parallax background zoom
      gsap.fromTo(
        bgImageRef.current,
        { scale: 1.15, filter: 'blur(4px)' },
        { scale: 1.0, filter: 'blur(0px)', duration: 2.4, ease: 'power2.out' }
      )

      // Cinematic staggered entrance
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.fromTo(
        badgeRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, delay: 0.3 }
      )
        .fromTo(
          titleLine1Ref.current,
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.1 },
          '-=0.6'
        )
        .fromTo(
          titleLine2Ref.current,
          { y: 60, opacity: 0, skewX: -6 },
          { y: 0, opacity: 1, skewX: 0, duration: 1.3, ease: 'power4.out' },
          '-=0.8'
        )
        .fromTo(
          descRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9 },
          '-=0.7'
        )
        .fromTo(
          ctaRef.current,
          { y: 25, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          '-=0.6'
        )
        .fromTo(
          telemetryRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9 },
          '-=0.5'
        )
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section 
      ref={containerRef}
      className="relative w-full h-[100dvh] min-h-[720px] max-h-[1200px] overflow-hidden flex flex-col justify-between pt-24 pb-12 px-6 sm:px-12 lg:px-20 text-white select-none"
    >
      {/* Moody Dark Forest Background with Moss-to-Black Gradient Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none bg-charcoal">
        <img
          ref={bgImageRef}
          src="https://images.unsplash.com/photo-1470115636492-6d2b56f9146d?auto=format&fit=crop&w=2400&q=85"
          alt="Atmospheric deep moss forest"
          className="w-full h-full object-cover object-center transform will-change-transform opacity-70"
        />
        {/* Layered Gradient Shaders: Deep Moss to Charcoal Ink */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-moss-950/70 to-moss-950/40 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-moss-950/60 to-transparent" />
      </div>

      {/* Subtle Top Metadata Bar */}
      <div className="relative z-10 w-full flex items-center justify-between pt-4 text-[11px] font-mono tracking-widest text-white/50 border-b border-white/10 pb-3">
        <div className="flex items-center gap-3">
          <span className="text-clay font-semibold">LOC: 45°20'N / 121°41'W</span>
          <span className="hidden sm:inline text-white/20">|</span>
          <span className="hidden sm:inline">BIOLOGICAL ARCHITECTURE SPECIFICATION</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 text-cream/80">
            <span className="w-1.5 h-1.5 rounded-full bg-clay animate-pulse" />
            GENOME RUNTIME v2.8
          </span>
        </div>
      </div>

      {/* Hero Content Area - Pushed to the Bottom-Left Third */}
      <div className="relative z-10 max-w-4xl mt-auto pb-4 sm:pb-8">
        {/* Clinical Taxonomy Chip */}
        <div ref={badgeRef} className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-mono tracking-wider text-cream mb-6">
          <Dna className="w-3.5 h-3.5 text-clay animate-spin" style={{ animationDuration: '12s' }} />
          <span>PRECISION EPIGENOMICS & CELLULAR RESTORATION</span>
        </div>

        {/* Large Scale Contrast Headline */}
        <div className="space-y-1 sm:space-y-2 mb-6 sm:mb-8">
          <h1 className="flex flex-col">
            <span 
              ref={titleLine1Ref}
              className="font-sans font-extrabold text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-cinematic text-cream uppercase drop-shadow-sm"
            >
              Nature is the
            </span>
            <span 
              ref={titleLine2Ref}
              className="font-serif italic font-normal text-6xl sm:text-8xl md:text-9xl lg:text-[9.5rem] tracking-tight text-clay lowercase leading-[0.88] drop-shadow-md"
            >
              Algorithm.
            </span>
          </h1>
        </div>

        {/* Description */}
        <p 
          ref={descRef}
          className="max-w-xl text-base sm:text-lg lg:text-xl font-sans text-cream/80 font-light leading-relaxed mb-8"
        >
          We synthesize avant-garde molecular biology with computational medicine. 
          Transition from reactive healthcare to predictive biological mastery.
        </p>

        {/* CTA Stack & Micro Badges */}
        <div ref={ctaRef} className="flex flex-wrap items-center gap-4 sm:gap-6">
          <MagneticButton
            variant="clay"
            size="lg"
            href="#features"
            className="shadow-glow-clay"
          >
            Initiate Bio-Audit
          </MagneticButton>

          <MagneticButton
            variant="glass"
            size="lg"
            href="#protocol"
          >
            Explore Protocol Stack
          </MagneticButton>

          <div className="hidden lg:flex items-center gap-3 pl-4 border-l border-white/15 text-xs font-mono text-white/70">
            <div className="flex -space-x-2">
              <span className="inline-block w-7 h-7 rounded-full bg-moss border-2 border-charcoal flex items-center justify-center text-[10px] font-bold text-cream">01</span>
              <span className="inline-block w-7 h-7 rounded-full bg-clay border-2 border-charcoal flex items-center justify-center text-[10px] font-bold text-cream">02</span>
              <span className="inline-block w-7 h-7 rounded-full bg-charcoal border-2 border-charcoal flex items-center justify-center text-[10px] font-bold text-cream">03</span>
            </div>
            <div>
              <p className="font-sans text-cream font-medium">99.4% Sequencing Fidelity</p>
              <p className="text-[10px] text-white/50">Clinical CLIA-Certified Lab</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Telemetry Strip & Scroll Indicator */}
      <div 
        ref={telemetryRef}
        className="relative z-10 w-full pt-4 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-white/60"
      >
        <div className="grid grid-cols-3 gap-4 sm:gap-8 w-full sm:w-auto">
          <div>
            <span className="block text-[10px] text-white/40 uppercase">Epigenetic Drift</span>
            <span className="text-sm font-semibold text-cream font-mono">-4.8 YRS</span>
          </div>
          <div>
            <span className="block text-[10px] text-white/40 uppercase">Cellular ATP</span>
            <span className="text-sm font-semibold text-clay font-mono">+32.4%</span>
          </div>
          <div>
            <span className="block text-[10px] text-white/40 uppercase">Vascular Age</span>
            <span className="text-sm font-semibold text-emerald-400 font-mono">OPTIMAL</span>
          </div>
        </div>

        <a 
          href="#features" 
          className="flex items-center gap-2 group text-white/60 hover:text-white transition-colors duration-300 ml-auto sm:ml-0"
        >
          <span className="text-[11px] tracking-widest uppercase">Scroll to Inspect</span>
          <div className="w-6 h-6 rounded-full border border-white/20 flex items-center justify-center group-hover:border-clay transition-colors duration-300">
            <ArrowDown className="w-3 h-3 group-hover:translate-y-0.5 transition-transform duration-300 text-clay" />
          </div>
        </a>
      </div>
    </section>
  )
}

export default Hero
