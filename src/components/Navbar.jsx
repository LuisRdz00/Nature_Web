import React, { useState, useEffect } from 'react'
import { Activity, ArrowUpRight, Menu, X, Shield, Sparkles } from 'lucide-react'
import MagneticButton from './ui/MagneticButton'

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Diagnostics', href: '#features' },
    { name: 'Philosophy', href: '#philosophy' },
    { name: 'Protocol Stack', href: '#protocol' },
    { name: 'Longevity Tiers', href: '#membership' },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 sm:px-6 pt-4 sm:pt-6 pointer-events-none">
      <nav 
        className={`pointer-events-auto w-full max-w-5xl rounded-full transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isScrolled 
            ? 'glass-nav-scrolled py-2.5 px-4 sm:px-6 shadow-clinical text-moss translate-y-0' 
            : 'glass-nav-top py-3 px-5 sm:px-8 text-white'
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a 
            href="#" 
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-clay rounded-full px-1"
          >
            <div className={`relative flex items-center justify-center w-8 h-8 rounded-full transition-colors duration-500 ${
              isScrolled ? 'bg-moss text-cream' : 'bg-white/20 text-white'
            }`}>
              <Activity className="w-4 h-4 transition-transform duration-500 group-hover:rotate-180 text-clay" />
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-clay animate-ping" />
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-clay" />
            </div>
            
            <div className="flex flex-col">
              <span className={`font-sans font-bold text-sm tracking-[0.18em] uppercase transition-colors duration-500 ${
                isScrolled ? 'text-charcoal' : 'text-white'
              }`}>
                NURA <span className="font-serif italic font-normal tracking-normal lowercase text-clay text-base">health</span>
              </span>
              <span className={`text-[9px] font-mono tracking-widest uppercase transition-colors duration-500 ${
                isScrolled ? 'text-moss/60' : 'text-white/60'
              }`}>
                BIO-CLINICAL OS v4.2
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1.5 lg:gap-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all duration-300 ${
                  isScrolled
                    ? 'text-charcoal/80 hover:text-moss hover:bg-moss/5'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Action CTA & Telemetry Indicator */}
          <div className="hidden sm:flex items-center gap-3">
            <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono tracking-wider border transition-colors duration-500 ${
              isScrolled 
                ? 'border-moss/10 bg-moss/5 text-moss' 
                : 'border-white/15 bg-white/10 text-white/90'
            }`}>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>LAB SYNC: ACTIVE</span>
            </div>

            <MagneticButton
              variant={isScrolled ? 'moss' : 'glass'}
              size="sm"
              href="#membership"
              icon={<ArrowUpRight className="w-3.5 h-3.5" />}
            >
              Access Protocol
            </MagneticButton>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`md:hidden p-2 rounded-full transition-colors ${
              isScrolled ? 'text-charcoal hover:bg-moss/10' : 'text-white hover:bg-white/10'
            }`}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-3 pt-3 border-t border-moss/10 flex flex-col gap-2 pb-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2 rounded-xl text-sm font-medium text-charcoal hover:bg-moss/10 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-2">
              <a
                href="#membership"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-moss text-cream text-xs font-semibold"
              >
                <span>Access Protocol</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

export default Navbar
