import React from 'react'
import { Settings } from 'lucide-react'
import { Button } from './button'
import { motion } from 'framer-motion'

export function SettingsButton() {
  const handleSettingsClick = () => {
    // TODO: Open admin login and settings modal
    console.log('Settings clicked - Admin login will be implemented')
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={handleSettingsClick}
      disabled={true} // Keep disabled for now as requested
      className="w-12 h-12 p-0 rounded-full bg-white/20 hover:bg-white/30 border border-white/30 backdrop-blur-sm disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <motion.div
        whileHover={{ rotate: 90 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
      >
        <Settings className="h-5 w-5 text-white" />
      </motion.div>
      <span className="sr-only">Settings</span>
    </Button>
  )
}