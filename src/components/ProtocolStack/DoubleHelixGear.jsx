import React, { useEffect, useRef } from 'react'

export const DoubleHelixGear = () => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animationFrameId
    let rotation = 0

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      canvas.width = rect.width * window.devicePixelRatio
      canvas.height = rect.height * window.devicePixelRatio
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
    }

    resize()
    window.addEventListener('resize', resize)

    const numPairs = 18
    const radius = 64
    const speed = 0.024

    const render = () => {
      const rect = canvas.getBoundingClientRect()
      const width = rect.width
      const height = rect.height
      const centerX = width / 2
      const centerY = height / 2

      ctx.clearRect(0, 0, width, height)

      // Draw gear teeth outer ring
      ctx.save()
      ctx.translate(centerX, centerY)
      ctx.rotate(rotation * 0.3)
      ctx.strokeStyle = 'rgba(204, 88, 51, 0.25)'
      ctx.lineWidth = 1.5
      ctx.setLineDash([4, 6])
      ctx.beginPath()
      ctx.arc(0, 0, radius * 1.6, 0, Math.PI * 2)
      ctx.stroke()
      ctx.setLineDash([])

      // Outer mechanical gear notches
      const numTeeth = 24
      for (let i = 0; i < numTeeth; i++) {
        const angle = (i / numTeeth) * Math.PI * 2
        const r1 = radius * 1.55
        const r2 = radius * 1.7
        ctx.beginPath()
        ctx.moveTo(Math.cos(angle) * r1, Math.sin(angle) * r1)
        ctx.lineTo(Math.cos(angle) * r2, Math.sin(angle) * r2)
        ctx.strokeStyle = i % 4 === 0 ? '#CC5833' : 'rgba(46, 64, 54, 0.3)'
        ctx.lineWidth = i % 4 === 0 ? 2 : 1
        ctx.stroke()
      }
      ctx.restore()

      // Calculate and sort 3D projected nodes of the double helix
      const points = []
      const stepY = (height * 0.75) / numPairs
      const startY = centerY - (height * 0.75) / 2

      for (let i = 0; i < numPairs; i++) {
        const y = startY + i * stepY
        const angle = rotation + (i * 0.35)
        
        // Strand 1
        const x1 = centerX + Math.cos(angle) * radius
        const z1 = Math.sin(angle) // -1 to 1 depth
        
        // Strand 2 (180 deg offset)
        const x2 = centerX + Math.cos(angle + Math.PI) * radius
        const z2 = Math.sin(angle + Math.PI)

        points.push({
          type: 'rung',
          y,
          x1,
          x2,
          z: (z1 + z2) / 2,
          p1: { x: x1, y, z: z1 },
          p2: { x: x2, y, z: z2 }
        })
      }

      // Sort by depth (z)
      points.sort((a, b) => a.z - b.z)

      // Draw horizontal connecting rungs (base pairs)
      points.forEach((p) => {
        const alpha = (p.z + 1.2) / 2.2
        ctx.beginPath()
        ctx.moveTo(p.x1, p.y)
        ctx.lineTo(p.x2, p.y)
        ctx.strokeStyle = `rgba(204, 88, 51, ${Math.max(0.15, alpha * 0.7)})`
        ctx.lineWidth = 1.5
        ctx.stroke()

        // Base pair center bead
        const midX = (p.x1 + p.x2) / 2
        ctx.beginPath()
        ctx.arc(midX, p.y, 2, 0, Math.PI * 2)
        ctx.fillStyle = '#CC5833'
        ctx.fill()
      })

      // Draw Strand Nodes with depth perspective
      for (let i = 0; i < numPairs; i++) {
        const y = startY + i * stepY
        const angle = rotation + (i * 0.35)

        // Strand 1 Node
        const x1 = centerX + Math.cos(angle) * radius
        const z1 = Math.sin(angle)
        const r1 = 3.5 + (z1 + 1) * 2
        const alpha1 = (z1 + 1.2) / 2.2

        ctx.beginPath()
        ctx.arc(x1, y, r1, 0, Math.PI * 2)
        ctx.fillStyle = z1 > 0 ? '#CC5833' : '#2E4036'
        ctx.shadowColor = '#CC5833'
        ctx.shadowBlur = z1 > 0 ? 8 : 0
        ctx.fill()
        ctx.shadowBlur = 0

        // Strand 2 Node
        const x2 = centerX + Math.cos(angle + Math.PI) * radius
        const z2 = Math.sin(angle + Math.PI)
        const r2 = 3.5 + (z2 + 1) * 2

        ctx.beginPath()
        ctx.arc(x2, y, r2, 0, Math.PI * 2)
        ctx.fillStyle = z2 > 0 ? '#2E4036' : '#CC5833'
        ctx.shadowColor = '#2E4036'
        ctx.shadowBlur = z2 > 0 ? 8 : 0
        ctx.fill()
        ctx.shadowBlur = 0
      }

      rotation += speed
      animationFrameId = requestAnimationFrame(render)
    }

    render()

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <div className="relative w-full h-full min-h-[300px] flex items-center justify-center">
      <canvas
        ref={canvasRef}
        className="w-full h-full max-w-[340px] max-h-[340px]"
      />
      {/* Biological index metadata overlay */}
      <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-[9px] font-mono text-moss/60 px-2 py-1 bg-white/40 backdrop-blur-sm rounded-lg border border-moss/5">
        <span>STRAND: ALPHA-BETA HELIX</span>
        <span>TORQUE: 2.8 pN·nm</span>
      </div>
    </div>
  )
}

export default DoubleHelixGear
