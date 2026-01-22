import React from 'react'
import { Moon, Sun } from 'lucide-react'
import { Button } from './button'
import { useTheme } from '@/contexts/ThemeContext'
import { motion } from 'framer-motion'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleTheme}
      className="w-12 h-12 p-0 rounded-full bg-white/20 hover:bg-white/30 border border-white/30 backdrop-blur-sm"
    >
      <motion.div
        initial={false}
        animate={{ 
          rotate: theme === 'dark' ? 180 : 0,
          scale: [1, 0.8, 1]
        }}
        transition={{ 
          rotate: { duration: 0.3, ease: 'easeInOut' },
          scale: { duration: 0.2, ease: 'easeInOut' }
        }}
      >
        {theme === 'light' ? (
          <Sun className="h-5 w-5 text-white" />
        ) : (
          <Moon className="h-5 w-5 text-white" />
        )}
      </motion.div>
      <span className="sr-only">Toggle theme</span>
    </Button>
  )
}