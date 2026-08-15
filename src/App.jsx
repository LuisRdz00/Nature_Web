import React from 'react'
import NoiseOverlay from './components/ui/NoiseOverlay'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import FeaturesSection from './components/Features/FeaturesSection'
import Philosophy from './components/Philosophy'
import ProtocolSection from './components/ProtocolStack/ProtocolSection'
import Membership from './components/Membership'
import Footer from './components/Footer'

function App() {
  return (
    <div className="relative min-h-screen bg-cream text-charcoal selection:bg-clay selection:text-cream">
      {/* Global CSS Noise Overlay */}
      <NoiseOverlay />

      {/* Floating Island Pill Navbar */}
      <Navbar />

      {/* Main Cinematic Landing Page Flow */}
      <main className="w-full">
        {/* Hero Section (100dvh, Dark Moody Forest, Large Contrast Typography) */}
        <Hero />

        {/* Features (Micro-UI Dashboard: Shuffler, Typewriter, Cursor Scheduler) */}
        <FeaturesSection />

        {/* Philosophy (Charcoal Parallax Manifesto) */}
        <Philosophy />

        {/* Protocol Stack (Sticky Stacking 3-layer Archive with Helix, Laser, EKG) */}
        <ProtocolSection />

        {/* Membership & Pricing */}
        <Membership />
      </main>

      {/* Deep Charcoal Footer with Operational Status */}
      <Footer />
    </div>
  )
}

export default App
