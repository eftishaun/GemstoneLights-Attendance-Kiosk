import React, { useState, useEffect } from 'react'
import { ThemeProvider } from '@/contexts/ThemeContext'
import { IdleScreen } from '@/components/screens/IdleScreen'
import { ActionSelectionScreen } from '@/components/screens/ActionSelectionScreen'
import { LoginScreen } from '@/components/screens/LoginScreen'
import { SuccessScreen } from '@/components/screens/SuccessScreen'
import { ErrorScreen } from '@/components/screens/ErrorScreen'
import type { KioskState, ClockAction, LoginMethod, Employee, ClockEvent } from '@/types'

// Mock data - in real app, this would come from API
const mockEmployees: Employee[] = [
  {
    id: '1',
    name: 'John Smith',
    pin: '1234',
    nfcId: 'nfc-001',
    photoUrl: '/photos/john.jpg',
    department: 'Engineering'
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    pin: '5678',
    nfcId: 'nfc-002',
    photoUrl: '/photos/sarah.jpg',
    department: 'Marketing'
  }
]

function AppContent() {
  const [kioskState, setKioskState] = useState<KioskState>({
    currentScreen: 'idle',
    isNfcReady: true, // Simulate NFC availability
  })

  const [isOnline, setIsOnline] = useState(true)
  const [isLoading, setIsLoading] = useState(false)

  // Simulate network status
  useEffect(() => {
    const checkNetwork = () => {
      setIsOnline(navigator.onLine)
    }

    window.addEventListener('online', checkNetwork)
    window.addEventListener('offline', checkNetwork)
    
    return () => {
      window.removeEventListener('online', checkNetwork)
      window.removeEventListener('offline', checkNetwork)
    }
  }, [])

  const handleContinue = () => {
    setKioskState(prev => ({
      ...prev,
      currentScreen: 'login',
      error: undefined
    }))
  }

  const handleActionSelect = (action: ClockAction) => {
    // Process the clock action immediately since user is already authenticated
    processClockAction(action)
  }

  const processClockAction = async (action: ClockAction) => {
    setIsLoading(true)
    
    try {
      // Simulate API call delay for processing the clock action
      await new Promise(resolve => setTimeout(resolve, 1000))

      // Create clock event using the authenticated employee
      const clockEvent: ClockEvent = {
        id: `event-${Date.now()}`,
        employeeId: kioskState.currentEmployee!.id,
        action: action,
        timestamp: new Date(),
        method: 'pin', // Use the method from login
        photoUrl: '/photos/capture.jpg', // Mock photo capture
        verified: true
      }

      setKioskState(prev => ({
        ...prev,
        currentScreen: 'success',
        selectedAction: action,
        lastEvent: clockEvent,
        error: undefined
      }))

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'clock-action-failed'
      setKioskState(prev => ({
        ...prev,
        currentScreen: 'error',
        selectedAction: action,
        error: errorMessage
      }))
    } finally {
      setIsLoading(false)
    }
  }

  const handleLogin = async (method: LoginMethod, credential?: string) => {
    setIsLoading(true)
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500))

      let employee: Employee | undefined

      // Mock authentication logic
      switch (method) {
        case 'pin':
          employee = mockEmployees.find(emp => emp.pin === credential)
          if (!employee) {
            throw new Error('invalid-pin')
          }
          break
        
        case 'nfc':
          // In real app, credential would be NFC card ID
          employee = mockEmployees[0] // Mock successful NFC read
          break
        
        case 'facial':
          // Mock facial recognition
          employee = mockEmployees[0] // Mock successful recognition
          break
        
        case 'qr':
          // Mock QR code scan
          employee = mockEmployees[0] // Mock successful scan
          break
        
        default:
          throw new Error('unsupported-method')
      }

      if (!employee) {
        throw new Error('employee-not-found')
      }

      // After successful login, go to action selection screen
      setKioskState(prev => ({
        ...prev,
        currentScreen: 'action-selection',
        currentEmployee: employee,
        error: undefined
      }))

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'unknown-error'
      setKioskState(prev => ({
        ...prev,
        currentScreen: 'error',
        error: errorMessage
      }))
    } finally {
      setIsLoading(false)
    }
  }

  const handleBack = () => {
    if (kioskState.currentScreen === 'action-selection') {
      // Go back to login from action selection (logout)
      setKioskState(prev => ({
        ...prev,
        currentScreen: 'login',
        currentEmployee: undefined,
        error: undefined
      }))
    } else if (kioskState.currentScreen === 'login') {
      // Go back to idle from login
      setKioskState(prev => ({
        ...prev,
        currentScreen: 'idle',
        error: undefined
      }))
    } else {
      // Go back to idle from error
      setKioskState(prev => ({
        ...prev,
        currentScreen: 'idle',
        selectedAction: undefined,
        currentEmployee: undefined,
        error: undefined
      }))
    }
  }

  const handleRetry = () => {
    if (kioskState.currentScreen === 'error' && kioskState.currentEmployee) {
      // If user is authenticated and there was an error with clock action, go back to action selection
      setKioskState(prev => ({
        ...prev,
        currentScreen: 'action-selection',
        error: undefined
      }))
    } else {
      // If error was during login, go back to login screen
      setKioskState(prev => ({
        ...prev,
        currentScreen: 'login',
        error: undefined
      }))
    }
  }

  const handleComplete = () => {
    setKioskState(prev => ({
      ...prev,
      currentScreen: 'idle',
      selectedAction: undefined,
      currentEmployee: undefined,
      lastEvent: undefined,
      error: undefined
    }))
  }

  // Render current screen
  switch (kioskState.currentScreen) {
    case 'idle':
      return (
        <IdleScreen
          onContinue={handleContinue}
          isNfcReady={kioskState.isNfcReady}
          isOnline={isOnline}
        />
      )

    case 'action-selection':
      return (
        <ActionSelectionScreen
          employee={kioskState.currentEmployee!}
          onActionSelect={handleActionSelect}
          onBack={handleBack}
          isNfcReady={kioskState.isNfcReady}
          isOnline={isOnline}
        />
      )

    case 'login':
      return (
        <LoginScreen
          onBack={handleBack}
          onLogin={handleLogin}
          isNfcReady={kioskState.isNfcReady}
          isLoading={isLoading}
        />
      )

    case 'success':
      return (
        <SuccessScreen
          event={kioskState.lastEvent!}
          employee={kioskState.currentEmployee!}
          onComplete={handleComplete}
        />
      )

    case 'error':
      return (
        <ErrorScreen
          error={kioskState.error!}
          onRetry={handleRetry}
          onBack={handleBack}
        />
      )

    default:
      return <div>Unknown screen</div>
  }
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  )
}

export default App