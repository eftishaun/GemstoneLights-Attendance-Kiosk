import React from 'react'
import { motion } from 'framer-motion'

interface CircularLoaderProps {
  duration?: number
  size?: number
  className?: string
}

export function CircularLoader({ duration = 5, size = 40, className = "" }: CircularLoaderProps) {
  const circumference = 2 * Math.PI * 16 // radius of 16

  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }}>
      <svg
        className="transform -rotate-90"
        width={size}
        height={size}
        viewBox="0 0 40 40"
      >
        {/* Background circle */}
        <circle
          cx="20"
          cy="20"
          r="16"
          stroke="currentColor"
          strokeWidth="3"
          fill="none"
          className="text-white/20"
        />
        {/* Progress circle */}
        <motion.circle
          cx="20"
          cy="20"
          r="16"
          stroke="currentColor"
          strokeWidth="3"
          fill="none"
          className="text-white/60"
          strokeLinecap="round"
          initial={{ strokeDasharray: circumference, strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: 0 }}
          transition={{
            duration: duration,
            ease: "linear"
          }}
        />
      </svg>
    </div>
  )
}