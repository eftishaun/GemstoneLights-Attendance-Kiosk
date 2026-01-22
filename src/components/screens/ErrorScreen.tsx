import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { SettingsButton } from '@/components/ui/settings-button'
import { BeamsBackground } from '@/components/ui/beams-background'
import { CircularLoader } from '@/components/ui/circular-loader'
import { useTheme } from '@/contexts/ThemeContext'
import { AlertCircle, RefreshCw, HelpCircle } from 'lucide-react'
import { formatTime, formatDate } from '@/lib/utils'

interface ErrorScreenProps {
  error: string
  onRetry: () => void
  onBack: () => void
}

export function ErrorScreen({ error, onRetry, onBack }: ErrorScreenProps) {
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
      onBack()
    }, 10000) // Increased timeout to 10 seconds
    return () => clearTimeout(timer)
  }, [onBack])

  const getErrorInfo = (error: string) => {
    switch (error) {
      case 'invalid-pin':
        return {
          title: 'Invalid PIN',
          message: 'The PIN you entered is incorrect. Please check your PIN and try again.',
          canRetry: true,
          severity: 'warning' as const
        }
      case 'nfc-read-error':
        return {
          title: 'NFC Read Error',
          message: 'Unable to read your NFC card. Please ensure your card is working and try tapping again.',
          canRetry: true,
          severity: 'warning' as const
        }
      case 'employee-not-found':
        return {
          title: 'Employee Not Found',
          message: 'Your employee record could not be found in the system. Please contact your supervisor for assistance.',
          canRetry: false,
          severity: 'error' as const
        }
      case 'facial-verification-failed':
        return {
          title: 'Verification Failed',
          message: 'Photo verification was unsuccessful. Please ensure good lighting and try again, or use a different login method.',
          canRetry: true,
          severity: 'warning' as const
        }
      case 'network-error':
        return {
          title: 'Network Error',
          message: 'Unable to connect to the server. Please check your internet connection and try again.',
          canRetry: true,
          severity: 'error' as const
        }
      case 'camera-error':
        return {
          title: 'Camera Error',
          message: 'Unable to access the camera for photo verification. Please try a different login method.',
          canRetry: false,
          severity: 'error' as const
        }
      default:
        return {
          title: 'Unexpected Error',
          message: error || 'An unexpected error occurred. Please try again or contact support if the problem persists.',
          canRetry: true,
          severity: 'error' as const
        }
    }
  }

  const errorInfo = getErrorInfo(error)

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
          <CircularLoader duration={10} size={48} className="text-white" />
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
            {/* Error Icon */}
            <motion.div 
              className={`mx-auto mb-8 p-6 rounded-full w-fit border ${
                errorInfo.severity === 'error' 
                  ? 'bg-red-500/20 border-red-400/30' 
                  : 'bg-amber-500/20 border-amber-400/30'
              }`}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5, type: "spring" }}
            >
              <AlertCircle className={`h-16 w-16 ${
                errorInfo.severity === 'error' ? 'text-red-400' : 'text-amber-400'
              }`} />
            </motion.div>

            {/* Error Title */}
            <motion.h1 
              className="text-5xl font-light text-white mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              {errorInfo.title}
            </motion.h1>

            {/* Error Message - Compact Card */}
            <motion.div 
              className={`bg-black/20 backdrop-blur-md border rounded-2xl p-8 mb-8 ${
                errorInfo.severity === 'error' 
                  ? 'border-red-400/30' 
                  : 'border-amber-400/30'
              }`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              <p className={`text-lg leading-relaxed ${
                errorInfo.severity === 'error' ? 'text-red-300' : 'text-amber-300'
              }`}>
                {errorInfo.message}
              </p>
            </motion.div>

            {/* Action Buttons */}
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              {errorInfo.canRetry && (
                <Button
                  variant="ghost"
                  size="lg"
                  onClick={onRetry}
                  className="px-8 py-4 bg-white/20 hover:bg-white/30 text-white border border-white/30 backdrop-blur-sm"
                >
                  <RefreshCw className="h-5 w-5 mr-2" />
                  Try Again
                </Button>
              )}
            </motion.div>

            {/* Help Section */}
            <motion.div 
              className="space-y-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.6 }}
            >
              <div className="flex items-center justify-center space-x-2 text-white/70">
                <HelpCircle className="h-5 w-5" />
                <span className="font-medium">Need Help?</span>
              </div>
              
              <p className="text-white/70">
                Contact your supervisor or IT support for assistance
              </p>

              {/* Demo Info */}
              {error === 'invalid-pin' && (
                <div className="bg-blue-500/20 border border-blue-400/30 rounded-lg p-4">
                  <p className="text-sm text-blue-300">
                    <strong>Demo Mode:</strong> Try PIN <span className="font-mono">1234</span> or <span className="font-mono">5678</span>
                  </p>
                </div>
              )}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}