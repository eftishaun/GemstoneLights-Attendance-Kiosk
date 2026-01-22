import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { SettingsButton } from '@/components/ui/settings-button'
import { BeamsBackground } from '@/components/ui/beams-background'
import { useTheme } from '@/contexts/ThemeContext'
import { 
  ArrowLeft,
  LogIn,
  LogOut,
  Coffee,
  Play,
  User
} from 'lucide-react'
import { formatTime, formatDate } from '@/lib/utils'
import type { ClockAction, Employee } from '@/types'

interface ActionSelectionScreenProps {
  employee: Employee
  onActionSelect: (action: ClockAction) => void
  onBack: () => void
  isNfcReady: boolean
  isOnline: boolean
}

export function ActionSelectionScreen({ employee, onActionSelect, onBack, isNfcReady, isOnline }: ActionSelectionScreenProps) {
  const [currentTime, setCurrentTime] = useState(new Date())
  const { theme } = useTheme()

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const actions = [
    { 
      action: 'clock-in' as ClockAction, 
      label: 'Clock In', 
      icon: LogIn,
      description: 'Start your work day'
    },
    { 
      action: 'clock-out' as ClockAction, 
      label: 'Clock Out', 
      icon: LogOut,
      description: 'End your work day'
    },
    { 
      action: 'start-break' as ClockAction, 
      label: 'Start Break', 
      icon: Coffee,
      description: 'Take a break'
    },
    { 
      action: 'end-break' as ClockAction, 
      label: 'End Break', 
      icon: Play,
      description: 'Return to work'
    },
  ]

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

        {/* Content Overlay */}
        <div className="relative z-10 h-full flex flex-col">
          {/* Employee Info with Back Button - Top Left */}
          <motion.div
            className="pt-12 pl-12 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.4 }}
          >
            <div className="flex items-center space-x-4">
              {/* Back Button */}
              <Button
                variant="ghost"
                size="sm"
                onClick={onBack}
                className="w-10 h-10 p-0 rounded-full bg-white/20 hover:bg-white/30 border border-white/30 backdrop-blur-sm flex-shrink-0"
              >
                <ArrowLeft className="h-4 w-4 text-white" />
              </Button>
              
              {/* Employee Info */}
              <div className="text-left">
                <div className="text-white font-semibold text-lg">{employee.name}</div>
                {employee.department && (
                  <div className="text-white/70 text-sm">{employee.department}</div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Title and Description - Same Left Alignment as employee info */}
          <div className="pl-12 mb-8">
            <motion.h1 
              className="text-5xl font-light text-white mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              Hi {employee.name.split(' ')[0]}, Welcome Back!
            </motion.h1>
            <motion.p 
              className="text-xl text-white/70"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              Select an action to continue
            </motion.p>
          </div>

          {/* Action Buttons Grid - Same Left Alignment, contained within right column */}
          <motion.div 
            className="absolute bottom-12 left-12 right-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <div className="grid grid-cols-4 gap-4 max-w-full">
              {actions.map(({ action, label, icon: Icon, description }, index) => (
                <motion.button
                  key={action}
                  className="group relative p-6 rounded-2xl bg-black/20 hover:bg-black/30 backdrop-blur-md border border-white/10 hover:border-white/20 transition-all duration-300 hover:scale-105 active:scale-95 touch-button min-h-[120px] flex flex-col justify-center"
                  onClick={() => onActionSelect(action)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1, duration: 0.4 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {/* Icon */}
                  <div className="flex justify-center mb-3">
                    <Icon className="h-6 w-6 text-white/80 group-hover:text-white transition-colors" />
                  </div>
                  
                  {/* Title */}
                  <div className="text-lg font-semibold text-white mb-2 text-center">
                    {label}
                  </div>
                  
                  {/* Description */}
                  <div className="text-xs text-white/60 group-hover:text-white/80 text-center transition-colors">
                    {description}
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}