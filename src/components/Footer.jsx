import React from 'react'
import { Activity, ArrowUpRight, ShieldCheck, Terminal, Heart, Dna, Lock, Globe } from 'lucide-react'
import MagneticButton from './ui/MagneticButton'

export const Footer = () => {
  return (
    <footer className="relative w-full bg-charcoal text-cream rounded-t-[3rem] sm:rounded-t-[4rem] pt-20 sm:pt-28 pb-12 px-6 sm:px-12 lg:px-20 border-t border-white/10 overflow-hidden select-none">
      {/* Subtle Background Glows */}
      <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-moss/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 rounded-full bg-clay/10 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Top Callout Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-16 border-b border-white/10">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white/70 text-xs font-mono mb-4 uppercase">
              <Activity className="w-3.5 h-3.5 text-clay" />
              <span>COMMENCE YOUR BIOLOGICAL PROTOCOL</span>
            </div>

            <h2 className="font-sans font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-cinematic text-cream uppercase leading-[1.08]">
              Ready to transcend <br />
              <span className="font-serif italic font-normal text-clay lowercase text-4xl sm:text-6xl lg:text-7xl">
                reactive medicine?
              </span>
            </h2>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-4">
            <MagneticButton
              variant="clay"
              size="lg"
              href="#membership"
              className="w-full shadow-glow-clay"
              icon={<ArrowUpRight className="w-4 h-4" />}
            >
              Request Clinical Admission
            </MagneticButton>
            <p className="text-xs font-mono text-white/50 text-center lg:text-left">
              Accepting 12 new applicants for the Q4 Longevity Cohort.
            </p>
          </div>
        </div>

        {/* Middle Navigation & Information Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 sm:gap-12 py-16 border-b border-white/10">
          {/* Brand Col */}
          <div className="col-span-2 lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-moss flex items-center justify-center text-clay">
                <Activity className="w-4 h-4" />
              </div>
              <span className="font-sans font-bold text-lg tracking-[0.2em] uppercase text-white">
                NURA <span className="font-serif italic font-normal text-clay lowercase text-xl">health</span>
              </span>
            </div>

            <p className="text-xs sm:text-sm font-sans text-white/60 font-light max-w-sm leading-relaxed">
              Clinical precision at the frontier of multi-omic biological optimization. 
              Bridging avant-garde genomics with proactive physician mastery.
            </p>

            {/* System Operational Badge */}
            <div className="inline-flex items-center gap-3 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-white/80">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span>SYSTEM OPERATIONAL :: ALL NODES ACTIVE</span>
            </div>
          </div>

          {/* Nav Col 1: Diagnostics */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-mono tracking-widest uppercase text-clay font-bold">
              DIAGNOSTICS
            </h4>
            <ul className="space-y-2 text-xs font-sans text-white/70">
              <li><a href="#features" className="hover:text-cream transition-colors">DNA Methylation Clocks</a></li>
              <li><a href="#features" className="hover:text-cream transition-colors">Microbiome 16S rRNA</a></li>
              <li><a href="#features" className="hover:text-cream transition-colors">Salivary CAR Slope</a></li>
              <li><a href="#features" className="hover:text-cream transition-colors">Whole-Exome Sequencing</a></li>
              <li><a href="#features" className="hover:text-cream transition-colors">Metabolic Autophagy Assay</a></li>
            </ul>
          </div>

          {/* Nav Col 2: Protocols */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-mono tracking-widest uppercase text-clay font-bold">
              PROTOCOLS
            </h4>
            <ul className="space-y-2 text-xs font-sans text-white/70">
              <li><a href="#protocol" className="hover:text-cream transition-colors">Senolytic Clearance</a></li>
              <li><a href="#protocol" className="hover:text-cream transition-colors">NAD+ Biogenesis Infusion</a></li>
              <li><a href="#protocol" className="hover:text-cream transition-colors">Peptide Bioregulators</a></li>
              <li><a href="#protocol" className="hover:text-cream transition-colors">Hyperbaric Oxygen (HBOT)</a></li>
              <li><a href="#protocol" className="hover:text-cream transition-colors">Circadian Phase Shift</a></li>
            </ul>
          </div>

          {/* Nav Col 3: Clinical & Legal */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-mono tracking-widest uppercase text-clay font-bold">
              INSTITUTE
            </h4>
            <ul className="space-y-2 text-xs font-sans text-white/70">
              <li><a href="#philosophy" className="hover:text-cream transition-colors">Our Manifesto</a></li>
              <li><a href="#membership" className="hover:text-cream transition-colors">Physician Board</a></li>
              <li><a href="#" className="hover:text-cream transition-colors">CLIA Quality Data</a></li>
              <li><a href="#" className="hover:text-cream transition-colors">HIPAA Compliance</a></li>
              <li><a href="#" className="hover:text-cream transition-colors">Institutional Ethics</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Utility Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-white/40">
          <div className="flex items-center gap-4">
            <span>© {new Date().getFullYear()} NURA HEALTH INC.</span>
            <span>ALL RIGHTS RESERVED.</span>
          </div>

          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1">
              <Lock className="w-3 h-3 text-clay" />
              256-BIT GENOME ENCRYPTION
            </span>
            <a href="#" className="hover:text-white transition-colors">PRIVACY PROTOCOL</a>
            <a href="#" className="hover:text-white transition-colors">TERMS OF SERVICE</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
