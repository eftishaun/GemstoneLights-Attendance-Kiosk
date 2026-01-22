export type ClockAction = 'clock-in' | 'clock-out' | 'start-break' | 'end-break'

export type LoginMethod = 'nfc' | 'pin' | 'facial' | 'qr'

export interface Employee {
  id: string
  name: string
  pin?: string
  nfcId?: string
  photoUrl?: string
  department?: string
}

export interface ClockEvent {
  id: string
  employeeId: string
  action: ClockAction
  timestamp: Date
  method: LoginMethod
  photoUrl?: string
  location?: string
  verified: boolean
}

export interface KioskState {
  currentScreen: 'idle' | 'action-selection' | 'login' | 'success' | 'error'
  selectedAction?: ClockAction
  currentEmployee?: Employee
  lastEvent?: ClockEvent
  isNfcReady: boolean
  error?: string
}