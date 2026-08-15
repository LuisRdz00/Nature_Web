import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Dna, ShieldAlert, Sparkles, Binary, CheckCircle2, ArrowRight } from 'lucide-react'
import MagneticButton from './ui/MagneticButton'

gsap.registerPlugin(ScrollTrigger)

export const Philosophy = () => {
  const sectionRef = useRef(null)
  const bgRef = useRef(null)
  const cardWrongRef = useRef(null)
  const cardOptimalRef = useRef(null)
  const manifestoTextRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax organic background texture movement
      gsap.to(bgRef.current, {
        y: '20%',
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })

      // Contrast comparison cards reveal
      gsap.fromTo(
        cardWrongRef.current,
        { opacity: 0, x: -50, scale: 0.95 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardWrongRef.current,
            start: 'top 80%',
          },
        }
      )

      gsap.fromTo(
        cardOptimalRef.current,
        { opacity: 0, x: 50, scale: 0.95 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardOptimalRef.current,
            start: 'top 80%',
          },
        }
      )

      // Manifesto text fade up
      gsap.fromTo(
        manifestoTextRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1.0,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: manifestoTextRef.current,
            start: 'top 85%',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="relative w-full py-28 sm:py-36 px-6 sm:px-12 lg:px-20 bg-charcoal text-cream overflow-hidden"
    >
      {/* High-Contrast Parallaxing Organic Texture */}
      <div className="absolute inset-0 z-0 overflow-hidden opacity-40 pointer-events-none">
        <img
          ref={bgRef}
          src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=2400&q=85"
          alt="Organic cellular microscopic topography"
          className="w-full h-[130%] object-cover object-center transform -translate-y-10 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-charcoal/80 to-charcoal" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Top Editorial Label */}
        <div className="flex items-center justify-between pb-8 border-b border-white/10 mb-16 sm:mb-20">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-clay" />
            <span className="text-xs font-mono tracking-widest uppercase text-white/60">
              MANIFESTO :: THE PARADIGM SHIFT
            </span>
          </div>
          <span className="text-xs font-mono text-white/40 hidden sm:inline">
            SECTION 02 / PROTOCOL ETHOS
          </span>
        </div>

        {/* Huge Comparison Headline Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 mb-20 sm:mb-28">
          {/* Column A: Modern Medicine (The Conventional Trap) */}
          <div
            ref={cardWrongRef}
            className="rounded-[2.5rem] p-8 sm:p-12 bg-white/5 border border-white/10 flex flex-col justify-between backdrop-blur-md relative group hover:border-white/20 transition-all duration-500"
          >
            <div className="mb-8">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white/70 text-xs font-mono mb-6 uppercase">
                <ShieldAlert className="w-3.5 h-3.5 text-white/50" />
                <span>The Conventional Trap</span>
              </span>

              <p className="text-xs font-mono uppercase tracking-widest text-white/50 mb-3">
                Reactive Healthcare asks:
              </p>
              <h3 className="font-sans font-bold text-3xl sm:text-5xl text-white/80 leading-tight tracking-tight">
                "What is <br />
                <span className="text-white/40 line-through decoration-clay/80 decoration-2">
                  wrong?
                </span>"
              </h3>
            </div>

            <div className="space-y-4 pt-8 border-t border-white/10 text-sm font-sans text-white/60 leading-relaxed">
              <p>
                Standard clinical models wait for pathology, treating illness only after cellular decay has manifested into symptoms. It is a system built on statistical averages and disease containment.
              </p>
              <ul className="space-y-2 text-xs font-mono text-white/50 pt-2">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-white/30" />
                  Waits for failure states (symptom onset)
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-white/30" />
                  Broad standard deviations (average ≠ optimal)
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-white/30" />
                  Isolated organ-silo treatment
                </li>
              </ul>
            </div>
          </div>

          {/* Column B: Nura Health (The Optimized Future) */}
          <div
            ref={cardOptimalRef}
            className="rounded-[2.5rem] p-8 sm:p-12 bg-moss border border-clay/40 flex flex-col justify-between relative shadow-clinical-hover group hover:border-clay transition-all duration-500"
          >
            <div className="mb-8">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-clay/20 text-clay text-xs font-mono mb-6 uppercase font-semibold border border-clay/30">
                <Sparkles className="w-3.5 h-3.5 text-clay" />
                <span>The Bio-Optimal Paradigm</span>
              </span>

              <p className="text-xs font-mono uppercase tracking-widest text-cream/70 mb-3">
                Nura Health asks:
              </p>
              <h3 className="font-sans font-bold text-3xl sm:text-5xl text-cream leading-tight tracking-tight">
                "What is <br />
                <span className="font-serif italic font-normal text-clay text-4xl sm:text-6xl lowercase">
                  optimal?
                </span>"
              </h3>
            </div>

            <div className="space-y-4 pt-8 border-t border-cream/20 text-sm font-sans text-cream/80 leading-relaxed">
              <p>
                We view human physiology as an elegant computational system. By intercepting epigenetic drift, microvascular degradation, and metabolic friction years before symptoms, we unlock sovereign vitality.
              </p>
              <ul className="space-y-2 text-xs font-mono text-cream/90 pt-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-clay" />
                  Real-time biomarker interception
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-clay" />
                  Individualized multi-tissue biological age calibration
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-clay" />
                  Systems biology integration across all physiological axes
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Editorial Quote Banner */}
        <div 
          ref={manifestoTextRef}
          className="max-w-4xl mx-auto text-center pt-8 border-t border-white/10"
        >
          <p className="font-serif italic text-2xl sm:text-4xl text-cream/90 font-light leading-relaxed mb-6">
            "Your genome is not a fixed destiny. It is dynamic biological software waiting for high-resolution input."
          </p>
          <div className="flex items-center justify-center gap-3 text-xs font-mono text-clay uppercase tracking-widest">
            <span>Dr. Elena Vance, MD, PhD</span>
            <span className="text-white/30">/</span>
            <span>Head of Molecular Architecture</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Philosophy
