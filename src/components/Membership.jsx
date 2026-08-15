import React, { useState } from 'react'
import { Check, Sparkles, Shield, ArrowRight, Activity, Zap, Star } from 'lucide-react'
import MagneticButton from './ui/MagneticButton'

const TIERS = [
  {
    id: 'baseline',
    name: 'Diagnostic Baseline',
    category: 'TIER 01 / BIOLOGICAL AUDIT',
    priceQuarterly: 1450,
    priceAnnually: 1200,
    period: '/ month',
    description: 'Comprehensive annual multi-omic mapping and epigenetic clock calibration for baseline biological clarity.',
    features: [
      'Whole-Exome Genomic Sequencing (100x)',
      'Horvath Epigenetic Methylation Clock (2x/yr)',
      'Metabolomic & Hormone Panel (84 Biomarkers)',
      'Quarterly MD Consultation & Diagnostic Review',
      'Nura Telemetry Mobile OS Access',
    ],
    highlight: false,
    cardBg: 'bg-white text-charcoal border-moss/10',
    buttonVariant: 'outline',
    buttonText: 'Select Baseline',
  },
  {
    id: 'performance',
    name: 'Performance Optimization',
    category: 'TIER 02 / CLINICAL BENCHMARK',
    priceQuarterly: 3200,
    priceAnnually: 2750,
    period: '/ month',
    description: 'Active biological optimization with autonomous regimen scheduling, bioregulator peptides, and continuous HRV telemetry.',
    features: [
      'Everything in Diagnostic Baseline',
      'Continuous Lead II HRV & Sleep Architecture Sync',
      'Bespoke Bioregulator Peptide & NAD+ Protocol',
      'Monthly Microbiome & Salivary Cortisol Sequencing',
      'Direct 24/7 Channel to Dedicated Longevity MD',
      'Priority Access to Nura Cryo & Hyperbaric Suites',
    ],
    highlight: true,
    badge: 'MOST PRESCRIBED PROTOCOL',
    cardBg: 'bg-moss text-cream border-clay ring-2 ring-clay/40 shadow-glow-moss',
    buttonVariant: 'clay',
    buttonText: 'Activate Performance Protocol',
  },
  {
    id: 'sovereign',
    name: 'Sovereign Longevity',
    category: 'TIER 03 / MOLECULAR MASTERY',
    priceQuarterly: 6800,
    priceAnnually: 5900,
    period: '/ month',
    description: 'Uncompromising cellular restoration featuring custom senolytics, autologous exosome therapy, and private laboratory access.',
    features: [
      'Everything in Performance Optimization',
      'Custom Senolytic & Autophagy Induction Cycles',
      'Quarterly Autologous Exosome & Cellular Infusions',
      'Private At-Home Phlebotomy & Biometric Hardware Kit',
      'Dedicated Chief Medical Officer & Bio-Statistician',
      'Annual On-Site Molecular Retesting Retreat',
    ],
    highlight: false,
    cardBg: 'bg-charcoal text-cream border-white/10',
    buttonVariant: 'cream',
    buttonText: 'Inquire for Sovereign',
  },
]

export const Membership = () => {
  const [isAnnual, setIsAnnual] = useState(true)

  return (
    <section 
      id="membership" 
      className="relative w-full py-24 sm:py-36 px-6 sm:px-12 lg:px-20 bg-cream text-charcoal overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-moss/10 text-moss text-xs font-mono tracking-wider font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5 text-clay" />
            <span>CLINICAL MEMBERSHIP & ADMISSION</span>
          </div>

          <h2 className="font-sans font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-cinematic text-charcoal uppercase leading-tight">
            Invest in Your <br />
            <span className="font-serif italic font-normal text-clay lowercase text-4xl sm:text-6xl lg:text-7xl">
              biological sovereignty.
            </span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-charcoal/70 max-w-xl mx-auto font-light leading-relaxed">
            Strict capacity limits per cohort to ensure clinical-grade precision and individual physician attention.
          </p>

          {/* Billing Cadence Switcher */}
          <div className="mt-8 inline-flex items-center p-1.5 rounded-full bg-charcoal/5 border border-moss/10">
            <button
              type="button"
              onClick={() => setIsAnnual(false)}
              className={`px-5 py-2 rounded-full text-xs font-mono font-medium transition-all duration-300 ${
                !isAnnual ? 'bg-moss text-cream shadow-sm' : 'text-charcoal/70 hover:text-charcoal'
              }`}
            >
              Quarterly Cadence
            </button>
            <button
              type="button"
              onClick={() => setIsAnnual(true)}
              className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs font-mono font-medium transition-all duration-300 ${
                isAnnual ? 'bg-moss text-cream shadow-sm' : 'text-charcoal/70 hover:text-charcoal'
              }`}
            >
              <span>Annual Cycle</span>
              <span className="px-2 py-0.5 rounded-full bg-clay text-cream text-[10px] font-bold">
                SAVE 18%
              </span>
            </button>
          </div>
        </div>

        {/* 3-Tier Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-8 items-stretch">
          {TIERS.map((tier) => {
            const price = isAnnual ? tier.priceAnnually : tier.priceQuarterly

            return (
              <div
                key={tier.id}
                className={`relative rounded-[2.5rem] p-8 sm:p-10 flex flex-col justify-between transition-all duration-500 shadow-clinical border ${
                  tier.highlight ? 'lg:-translate-y-4 lg:scale-105' : 'hover:border-moss/30'
                } ${tier.cardBg}`}
              >
                {/* Pop Badge for Middle Card */}
                {tier.highlight && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-clay text-cream text-[10px] font-mono tracking-widest font-bold uppercase shadow-glow-clay flex items-center gap-1.5">
                    <Star className="w-3 h-3 fill-current" />
                    <span>{tier.badge}</span>
                  </div>
                )}

                <div>
                  {/* Category Taxonomy */}
                  <span className="text-[10px] font-mono uppercase tracking-widest opacity-60 font-semibold block mb-3">
                    {tier.category}
                  </span>

                  <h3 className="font-sans font-extrabold text-2xl sm:text-3xl tracking-tight mb-3">
                    {tier.name}
                  </h3>

                  <p className="text-xs sm:text-sm opacity-80 leading-relaxed mb-6 font-light">
                    {tier.description}
                  </p>

                  {/* Pricing Display */}
                  <div className="flex items-baseline gap-1 pb-6 mb-6 border-b border-current/15">
                    <span className="font-serif italic font-bold text-4xl sm:text-5xl">
                      ${price.toLocaleString()}
                    </span>
                    <span className="text-xs font-mono opacity-60">{tier.period}</span>
                  </div>

                  {/* Feature Checklist */}
                  <div className="space-y-3.5 mb-8">
                    <span className="text-[10px] font-mono uppercase tracking-wider opacity-60 block font-semibold">
                      INCLUDED CLINICAL PROTOCOLS
                    </span>
                    {tier.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5 text-xs sm:text-sm font-sans font-light">
                        <div className={`mt-0.5 w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${
                          tier.highlight ? 'bg-clay text-cream' : 'bg-moss/10 text-moss'
                        }`}>
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </div>
                        <span className="leading-snug">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <div className="pt-4 border-t border-current/10">
                  <MagneticButton
                    variant={tier.buttonVariant}
                    size="md"
                    className="w-full"
                    icon={<ArrowRight className="w-4 h-4" />}
                  >
                    {tier.buttonText}
                  </MagneticButton>
                  <p className="text-center text-[10px] font-mono opacity-50 mt-2.5">
                    CLIA-Certified Lab Validation Included
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Clinical Assurance Strip */}
        <div className="mt-16 p-6 rounded-[2rem] bg-white border border-moss/10 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-moss/10 flex items-center justify-center text-moss shrink-0">
              <Shield className="w-6 h-6 text-clay" />
            </div>
            <div>
              <h4 className="font-sans font-bold text-sm text-charcoal">
                Institutional-Grade Data Sovereignty & HIPAA Privacy
              </h4>
              <p className="text-xs font-sans text-charcoal/60">
                Your biological datasets and DNA sequencing remain strictly encrypted and non-commercialized.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-xs font-mono text-moss/70">
            <span className="px-3 py-1 rounded-full bg-cream border border-moss/10">CAP ACCREDITED</span>
            <span className="px-3 py-1 rounded-full bg-cream border border-moss/10">ISO 15189</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Membership
