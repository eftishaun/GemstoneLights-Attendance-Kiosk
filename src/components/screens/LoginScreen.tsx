import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { SettingsButton } from '@/components/ui/settings-button'
import { BeamsBackground } from '@/components/ui/beams-background'
import { NFCAnimation } from '@/components/ui/nfc-animation'
import { ShiningText } from '@/components/ui/shining-text'
import { AnimatedCard } from '@/components/ui/animated-card'
import { useTheme } from '@/contexts/ThemeContext'
import { KeyRound, Loader2, Shield, CreditCard } from 'lucide-react'
import { formatTime, formatDate } from '@/lib/utils'
import type { LoginMethod } from '@/types'

interface LoginScreenProps {
  onBack: () => void
  onLogin: (method: LoginMethod, credential?: string) => void
  isNfcReady: boolean
  isLoading: boolean
}

export function LoginScreen({ 
  onBack, 
  onLogin, 
  isNfcReady, 
  isLoading 
}: LoginScreenProps) {
  const [currentTime, setCurrentTime] = useState(new Date())
  const [pinInput, setPinInput] = useState('')
  const [isListeningForNfc, setIsListeningForNfc] = useState(false)
  const { theme } = useTheme()

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    if (isNfcReady) {
      setIsListeningForNfc(true)
      const nfcTimeout = setTimeout(() => {
        setIsListeningForNfc(false)
      }, 30000)
      return () => clearTimeout(nfcTimeout)
    }
  }, [isNfcReady])

  // Auto timeout after 60 seconds of inactivity
  useEffect(() => {
    const timeout = setTimeout(() => {
      onBack()
    }, 60000)
    return () => clearTimeout(timeout)
  }, [onBack])

  const handlePinDigit = (digit: string) => {
    if (pinInput.length < 4) {
      setPinInput(prev => prev + digit)
    }
  }

  const handlePinClear = () => {
    setPinInput('')
  }

  const handlePinSubmit = () => {
    if (pinInput.length === 4) {
      onLogin('pin', pinInput)
    }
  }

  if (isLoading) {
    return (
      <div className="kiosk-layout">
        {/* Left Sidebar - White Background */}
        <motion.div 
          className="w-80 bg-white dark:bg-gray-50 flex flex-col"
          initial={{ x: -320 }}
          animate={{ x: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <div className="p-8">
            <img 
              src="/logo.svg" 
              alt="Gemstone Lights" 
              className="w-full h-auto object-contain max-h-32"
            />
          </div>
          <div className="flex-1"></div>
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
          <div className="absolute top-12 right-12 z-20">
            <SettingsButton />
          </div>
          <BeamsBackground intensity="strong" className="absolute inset-0" />
          <div className="relative z-10 h-full flex items-center justify-center pl-12">
            <motion.div
              className="text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <div className="mb-8">
                <Loader2 className="h-20 w-20 animate-spin text-white mx-auto mb-6" />
              </div>
              <h2 className="text-4xl font-light text-white mb-4">Authenticating...</h2>
              <p className="text-xl text-white/70 mb-8">Please wait while we verify your identity</p>
              <div className="px-6 py-3 bg-white/20 text-white border border-white/30 rounded-full inline-flex items-center">
                <Shield className="h-4 w-4 mr-2" />
                Secure Login
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    )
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

        {/* Content Overlay - Centered with even margins */}
        <div className="relative z-10 h-full flex items-center justify-center p-16">
          <div className="grid grid-cols-5 gap-16 w-full max-w-7xl h-full">
            
            {/* Left Column - PIN Keypad (2/5 width) */}
            <motion.div
              className="col-span-2 flex flex-col justify-center"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <Card className="bg-black/20 backdrop-blur-md border border-white/20 shadow-2xl h-[600px]">
                <CardContent className="p-8 h-full flex flex-col justify-center">
                  <div className="text-center mb-10">
                    <div className="mb-8">
                      <span className="text-xl font-semibold text-white">PIN Entry</span>
                    </div>

                    {/* PIN Display */}
                    <div className="flex justify-center space-x-3 mb-10">
                      {[...Array(4)].map((_, i) => (
                        <div
                          key={i}
                          className={`w-5 h-5 rounded-full border-2 transition-all duration-200 ${
                            i < pinInput.length 
                              ? 'bg-white border-white scale-110' 
                              : 'border-white/30'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-white/70 mb-10 text-base">Enter your 4-digit PIN</p>
                  </div>

                  {/* PIN Keypad - Circular Buttons */}
                  <div className="grid grid-cols-3 gap-4 max-w-xs mx-auto">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((digit) => (
                      <Button
                        key={digit}
                        variant="ghost"
                        size="lg"
                        className="w-16 h-16 rounded-full text-xl font-semibold bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all duration-200 hover:scale-105"
                        onClick={() => handlePinDigit(digit.toString())}
                      >
                        {digit}
                      </Button>
                    ))}
                    <Button
                      variant="ghost"
                      size="lg"
                      className="w-16 h-16 rounded-full text-xs bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all duration-200 hover:scale-105"
                      onClick={handlePinClear}
                    >
                      Clear
                    </Button>
                    <Button
                      variant="ghost"
                      size="lg"
                      className="w-16 h-16 rounded-full text-xl font-semibold bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all duration-200 hover:scale-105"
                      onClick={() => handlePinDigit('0')}
                    >
                      0
                    </Button>
                    <Button
                      variant="default"
                      size="lg"
                      className="w-16 h-16 rounded-full text-base font-semibold bg-white/30 hover:bg-white/40 text-white border border-white/30 transition-all duration-200 hover:scale-105"
                      onClick={handlePinSubmit}
                      disabled={pinInput.length !== 4}
                    >
                      Enter
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Right Column - NFC Card (3/5 width) */}
            <motion.div
              className="col-span-3 flex flex-col items-center justify-center"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              {isNfcReady ? (
                <div className="text-center">
                  {/* Animated NFC Card Design */}
                  <AnimatedCard circleSize={300} className="w-96 h-60">
                    <div className="relative w-full h-full rounded-2xl bg-gradient-to-br from-slate-700/40 to-slate-900/60 border border-white/20 shadow-xl backdrop-blur-sm">
                      {/* Card Background Elements */}
                      <div className="absolute inset-0 rounded-2xl overflow-hidden">
                        {/* Subtle gradient overlay */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent" />
                        
                        {/* Logo - Top Left Corner */}
                        <div className="absolute top-2 left-4">
                          <img 
                            src="/logo.svg" 
                            alt="Gemstone Lights" 
                            className="w-48 h-16 object-contain"
                            style={{ 
                              filter: 'brightness(0) invert(1)',
                              opacity: 0.9
                            }}
                          />
                        </div>
                        
                        {/* Credit card icon */}
                        <div className="absolute bottom-4 left-4">
                          <CreditCard className="h-6 w-6 text-white/40" />
                        </div>
                      </div>

                      {/* NFC Animation in center - Always active */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <NFCAnimation 
                          isActive={true} 
                          className="w-48 h-48"
                        />
                      </div>

                      {/* Card Text */}
                      <div className="absolute bottom-4 right-4 text-right">
                        <div className="text-white/70 text-sm font-medium">Employee ID</div>
                        <div className="text-white/50 text-xs mt-1">Tap to authenticate</div>
                      </div>
                    </div>
                  </AnimatedCard>

                  {/* Status Text with Shining Animation */}
                  <motion.div 
                    className="mt-10"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8, duration: 0.6 }}
                  >
                    <div className="mb-4">
                      <ShiningText 
                        text={isListeningForNfc ? 'Ready to Scan' : 'Tap Your Card'} 
                        fontSize="text-5xl"
                        className="font-light"
                      />
                    </div>
                    <p className="text-white/70 text-lg mb-6">
                      Hold your employee card near the reader
                    </p>
                  </motion.div>
                </div>
              ) : (
                <div className="text-center">
                  <div className="w-96 h-60 rounded-2xl bg-gray-500/20 border-2 border-white/10 flex items-center justify-center mb-8">
                    <div className="text-center">
                      <div className="w-20 h-20 mx-auto mb-4 opacity-30">
                        <NFCAnimation isActive={true} />
                      </div>
                      <p className="text-white/50">NFC Not Available</p>
                    </div>
                  </div>
                  <h3 className="text-2xl font-semibold text-white/50 mb-3">
                    NFC Reader Offline
                  </h3>
                  <p className="text-white/50">
                    Please use PIN entry to login
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}