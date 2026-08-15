import React, { useRef } from 'react'
import gsap from 'gsap'

export const MagneticButton = ({
  children,
  onClick,
  variant = 'moss', // 'moss' | 'clay' | 'glass' | 'charcoal' | 'outline' | 'cream'
  className = '',
  size = 'md', // 'sm' | 'md' | 'lg'
  icon,
  iconPosition = 'right',
  href,
  target,
  rel,
  disabled = false,
  ...props
}) => {
  const buttonRef = useRef(null)
  const textRef = useRef(null)

  const handleMouseMove = (e) => {
    if (disabled || !buttonRef.current) return
    const rect = buttonRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2

    gsap.to(buttonRef.current, {
      x: x * 0.28,
      y: y * 0.28,
      scale: 1.03,
      duration: 0.4,
      ease: 'power2.out',
    })

    if (textRef.current) {
      gsap.to(textRef.current, {
        x: x * 0.14,
        y: y * 0.14,
        duration: 0.4,
        ease: 'power2.out',
      })
    }
  }

  const handleMouseLeave = () => {
    if (disabled || !buttonRef.current) return
    gsap.to(buttonRef.current, {
      x: 0,
      y: 0,
      scale: 1,
      duration: 0.6,
      ease: 'elastic.out(1, 0.4)',
    })

    if (textRef.current) {
      gsap.to(textRef.current, {
        x: 0,
        y: 0,
        duration: 0.6,
        ease: 'elastic.out(1, 0.4)',
      })
    }
  }

  const sizeClasses = {
    sm: 'px-4 py-2 text-xs tracking-wider',
    md: 'px-7 py-3.5 text-sm tracking-wide',
    lg: 'px-9 py-4 text-base tracking-wide',
  }

  const variantStyles = {
    moss: {
      btn: 'bg-moss border border-moss/20 hover:border-moss/40 shadow-clinical hover:shadow-clinical-hover',
      slide: 'bg-clay',
      text: 'text-cream group-hover:text-cream',
    },
    clay: {
      btn: 'bg-clay border border-clay/30 hover:border-clay shadow-glow-clay',
      slide: 'bg-charcoal',
      text: 'text-cream group-hover:text-cream',
    },
    glass: {
      btn: 'bg-white/10 backdrop-blur-md border border-white/20 hover:border-white/50 shadow-floating',
      slide: 'bg-white',
      text: 'text-white group-hover:text-charcoal',
    },
    charcoal: {
      btn: 'bg-charcoal border border-white/10 hover:border-white/30',
      slide: 'bg-clay',
      text: 'text-cream group-hover:text-cream',
    },
    outline: {
      btn: 'bg-transparent border border-moss/30 hover:border-moss',
      slide: 'bg-moss',
      text: 'text-moss group-hover:text-cream',
    },
    cream: {
      btn: 'bg-cream border border-charcoal/10 hover:border-charcoal/30',
      slide: 'bg-moss',
      text: 'text-charcoal group-hover:text-cream',
    }
  }

  const currentVariant = variantStyles[variant] || variantStyles.moss
  const Comp = href ? 'a' : 'button'

  return (
    <Comp
      ref={buttonRef}
      href={href}
      target={target}
      rel={rel}
      onClick={onClick}
      disabled={disabled}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative inline-flex items-center justify-center overflow-hidden rounded-full font-medium transition-all duration-300 select-none ${sizeClasses[size]} ${currentVariant.btn} ${className}`}
      {...props}
    >
      {/* Sliding background layer */}
      <span 
        className={`absolute inset-0 translate-y-[102%] rounded-full transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-y-0 ${currentVariant.slide}`} 
        aria-hidden="true"
      />

      {/* Content wrapper with micro-parallax and responsive text contrast */}
      <span 
        ref={textRef} 
        className={`relative z-10 flex items-center justify-center gap-2.5 transition-colors duration-300 font-sans ${currentVariant.text}`}
      >
        {icon && iconPosition === 'left' && (
          <span className="transition-transform duration-300 group-hover:scale-110">
            {icon}
          </span>
        )}
        <span>{children}</span>
        {icon && iconPosition === 'right' && (
          <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:scale-110">
            {icon}
          </span>
        )}
      </span>
    </Comp>
  )
}

export default MagneticButton
