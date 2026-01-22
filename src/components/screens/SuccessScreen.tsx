import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { SettingsButton } from '@/components/ui/settings-button'
import { BeamsBackground } from '@/components/ui/beams-background'
import { CircularLoader } from '@/components/ui/circular-loader'
import { useTheme } from '@/contexts/ThemeContext'
import { CheckCircle, Clock } from 'lucide-react'
import { formatTime, formatDate } from '@/lib/utils'
import type { ClockEvent, Employee } from '@/types'

interface SuccessScreenProps {
  event: ClockEvent
  employee: Employee
  onComplete: () => void
}

export function SuccessScreen({ event, employee, onComplete }: SuccessScreenProps) {
  const [currentTime, setCurrentTime] = useState(new Date())
  const { theme } = useTheme()

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete()
    }, 8000) // Increased timeout to 8 seconds
    return () => clearTimeout(timer)
  }, [onComplete])

  const actionConfig = {
    'clock-in': { 
      label: 'Successfully Clocked In', 
      bgColor: 'bg-green-500/20',
      textColor: 'text-green-400',
      borderColor: 'border-green-400/30'
    },
    'clock-out': { 
      label: 'Successfully Clocked Out', 
      bgColor: 'bg-red-500/20',
      textColor: 'text-red-400',
      borderColor: 'border-red-400/30'
    },
    'start-break': { 
      label: 'Break Started', 
      bgColor: 'bg-amber-500/20',
      textColor: 'text-amber-400',
      borderColor: 'border-amber-400/30'
    },
    'end-break': { 
      label: 'Break Ended', 
      bgColor: 'bg-blue-500/20',
      textColor: 'text-blue-400',
      borderColor: 'border-blue-400/30'
    }
  }

  const config = actionConfig[event.action]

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

        {/* Circular Loader - Bottom Right */}
        <div className="absolute bottom-12 right-12 z-20">
          <CircularLoader duration={8} size={48} className="text-white" />
        </div>

        {/* Beams Animated Background */}
        <BeamsBackground intensity="strong" className="absolute inset-0" />

        {/* Content Overlay */}
        <div className="relative z-10 h-full flex items-center justify-center px-16">
          <motion.div
            className="text-center max-w-2xl"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            {/* Success Icon */}
            <motion.div 
              className="mx-auto mb-8 p-6 bg-green-500/20 rounded-full w-fit border border-green-400/30"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5, type: "spring" }}
            >
              <CheckCircle className="h-16 w-16 text-green-400" />
            </motion.div>

            {/* Employee Info - Clean Layout */}
            <motion.div 
              className="text-center mb-10"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <h2 className="text-3xl font-semibold text-white mb-2">{employee.name}</h2>
              {employee.department && (
                <p className="text-xl text-white/70 mb-8">{employee.department}</p>
              )}

              {/* Action Details - Clean Design */}
              <div className="space-y-4">
                <div className="flex items-center justify-center space-x-3">
                  <Clock className={`h-6 w-6 ${config.textColor}`} />
                  <h3 className={`text-2xl font-light text-white`}>
                    {config.label}
                  </h3>
                </div>
                <p className="text-4xl font-light text-white/90">
                  {formatTime(event.timestamp)}
                </p>
                <p className="text-lg text-white/60">
                  {formatDate(event.timestamp)}
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}