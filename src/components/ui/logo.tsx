import React from 'react'

interface LogoProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

export function Logo({ className = '', size = 'md' }: LogoProps) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16'
  }

  return (
    <div className={`${sizeClasses[size]} ${className}`}>
      <img 
        src="/logo.svg" 
        alt="Gemstone Lights" 
        className="w-full h-full object-contain"
        onError={(e) => {
          // Fallback to a simple SVG if logo file not found
          const target = e.target as HTMLImageElement
          target.style.display = 'none'
          target.nextElementSibling?.classList.remove('hidden')
        }}
      />
      {/* Fallback SVG logo */}
      <svg 
        className="w-full h-full text-gray-600 hidden" 
        viewBox="0 0 24 24" 
        fill="currentColor"
      >
        <path d="M12 2L2 7v10c0 5.55 3.84 9.74 9 11 5.16-1.26 9-5.45 9-11V7l-10-5z"/>
        <circle cx="12" cy="12" r="3"/>
      </svg>
    </div>
  )
}