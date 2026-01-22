"use client"

import * as React from "react"
import { motion } from "framer-motion"

interface ShiningTextProps {
  text: string
  className?: string
  fontSize?: string
}

export function ShiningText({ text, className = "", fontSize = "text-base" }: ShiningTextProps) {
  return (
    <motion.h1
      className={`bg-[linear-gradient(110deg,#404040,35%,#fff,50%,#404040,75%,#404040)] bg-[length:200%_100%] bg-clip-text font-light text-transparent ${fontSize} ${className}`}
      initial={{ backgroundPosition: "200% 0" }}
      animate={{ backgroundPosition: "-200% 0" }}
      transition={{
        repeat: Infinity,
        duration: 5,
        ease: "linear",
      }}
    >
      {text}
    </motion.h1>
  )
}