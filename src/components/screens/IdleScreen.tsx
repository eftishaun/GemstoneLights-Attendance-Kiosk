import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { AnimatedBorderButton } from '@/components/ui/animated-border-button'
import { SettingsButton } from '@/components/ui/settings-button'
import { BeamsBackground } from '@/components/ui/beams-background'
import { useTheme } from '@/contexts/ThemeContext'
import { ArrowRight } from 'lucide-react'
import { formatTime, formatDate } from '@/lib/utils'

interface IdleScreenProps {
  onContinue: () => void
  isNfcReady: boolean
  isOnline: boolean
}

export function IdleScreen({ onContinue, isNfcReady, isOnline }: IdleScreenProps) {
  const [currentTime, setCurrentTime] = useState(new Date())
  const { theme } = useTheme()

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const getGreeting = () => {
    const hour = currentTime.getHours()
    if (hour < 12) return "Good Morning!"
    if (hour < 17) return "Good Afternoon!"
    return "Good Evening!"
  }

  return (
    <div className="kiosk-layout">
      {/* Left Sidebar - White Background */}
      <motion.div 
        className="w-80 bg-white dark:bg-gray-50 flex flex-col"
        initial={{ x: -320 }}
        animate={{ x: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        {/* Logo - Full Width */}
        <div className="p-8">
          <img 
            src="/logo.svg" 
            alt="Gemstone Lights" 
            className="w-full h-auto object-contain max-h-32"
            onError={(e) => {
              console.log('Logo failed to load from /logo.svg')
            }}
          />
        </div>

        {/* Spacer */}
        <div className="flex-1"></div>

        {/* Time Display - Bottom Left Aligned */}
        <motion.div 
          className="px-8 pb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <div className="text-left">
            <motion.div 
              className="text-6xl font-light text-gray-900 dark:text-gray-800 mb-2 flex items-baseline"
              key={formatTime(currentTime)}
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <span>{formatTime(currentTime).replace(/\s(AM|PM)/, '')}</span>
              <span className="text-2xl ml-2 font-normal">{formatTime(currentTime).match(/\s(AM|PM)/)?.[1]}</span>
            </motion.div>
            <div className="text-lg text-gray-600 dark:text-gray-700">
              {formatDate(currentTime)}
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Right Main Content - Beams Background */}
      <div className="flex-1 relative">
        {/* Settings Button - Top Right with consistent padding */}
        <div className="absolute top-12 right-12 z-20">
          <SettingsButton />
        </div>

        {/* Beams Animated Background */}
        <BeamsBackground intensity="strong" className="absolute inset-0" />

        {/* Content Overlay - Centered */}
        <div className="relative z-10 h-full flex items-center justify-center p-12">
          {/* Centered Content */}
          <div className="text-center">
            <motion.h2 
              className="text-3xl font-light text-white/80 mb-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              Hey There,
            </motion.h2>
            <motion.h1 
              className="text-7xl font-light text-white mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              {getGreeting()}
            </motion.h1>
            
            {/* Continue Button - Centered */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="flex justify-center"
            >
              <AnimatedBorderButton
                onClick={onContinue}
              >
                Continue
                <ArrowRight className="ml-3 h-6 w-6" />
              </AnimatedBorderButton>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}