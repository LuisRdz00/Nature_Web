import React from 'react'

export const NoiseOverlay = () => {
  return (
    <div 
      className="fixed inset-0 pointer-events-none z-50 bg-noise opacity-40 mix-blend-overlay" 
      aria-hidden="true"
    />
  )
}

export default NoiseOverlay
