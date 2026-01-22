import React from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'

interface AnimatedBorderButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
  className?: string
  size?: 'default' | 'sm' | 'lg' | 'xl'
}

export function AnimatedBorderButton({ 
  children, 
  className, 
  size = 'xl',
  ...props 
}: AnimatedBorderButtonProps) {
  return (
    <Button 
      size={size}
      className={cn(
        "relative bg-transparent hover:bg-white/10 text-white px-8 py-4 text-lg font-semibold rounded-full border border-white/30 backdrop-blur-sm transition-all duration-200 whitespace-nowrap",
        className
      )}
      {...props}
    >
      {/* Animated Border */}
      <div
        className={cn(
          "-inset-px pointer-events-none absolute rounded-[inherit] border-2 border-transparent [mask-clip:padding-box,border-box]",
          "[mask-composite:intersect] [mask-image:linear-gradient(transparent,transparent),linear-gradient(#000,#000)]"
        )}
      >
        <motion.div
          key="slow-animation"
          className={cn(
            "absolute bg-gradient-to-r from-transparent via-white to-transparent"
          )}
          animate={{
            offsetDistance: ["0%", "100%"],
          }}
          style={{
            width: 60,
            height: 4,
            offsetPath: `rect(0 auto auto 0 round 9999px)`,
          }}
          transition={{
            repeat: Number.POSITIVE_INFINITY,
            duration: 10,
            ease: "linear",
          }}
        />
      </div>
      
      {/* Button Content */}
      <span className="relative z-10 flex items-center">{children}</span>
    </Button>
  )
}