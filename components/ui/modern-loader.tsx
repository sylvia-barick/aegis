"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface ModernLoaderProps {
  className?: string
  size?: "sm" | "md" | "lg"
  variant?: "pulse" | "spin" | "wave" | "quantum"
}

export function ModernLoader({ 
  className, 
  size = "md", 
  variant = "quantum" 
}: ModernLoaderProps) {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-12 h-12", 
    lg: "w-16 h-16"
  }

  if (variant === "pulse") {
    return (
      <div className={cn("flex items-center justify-center", className)}>
        <motion.div
          className={cn(
            "rounded-full glass-ultra border-2 border-[#00f5ff]/50",
            sizeClasses[size]
          )}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
    )
  }

  if (variant === "spin") {
    return (
      <div className={cn("flex items-center justify-center", className)}>
        <motion.div
          className={cn(
            "rounded-full border-4 border-transparent border-t-[#ff3b3b] border-r-[#ffb703]",
            sizeClasses[size]
          )}
          animate={{ rotate: 360 }}
          transition={{
            duration: 1,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>
    )
  }

  if (variant === "wave") {
    return (
      <div className={cn("flex items-center justify-center gap-1", className)}>
        {[0, 1, 2, 3].map((i) => (
          <motion.div
            key={i}
            className="w-2 h-8 bg-gradient-to-t from-[#ff3b3b] to-[#00f5ff] rounded-full"
            animate={{
              scaleY: [1, 2, 1],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              delay: i * 0.2,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>
    )
  }

  // Quantum variant (default)
  return (
    <div className={cn("flex items-center justify-center", className)}>
      <div className="relative">
        <motion.div
          className={cn(
            "rounded-full glass-ultra border border-[#00f5ff]/30",
            sizeClasses[size]
          )}
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        <motion.div
          className={cn(
            "absolute inset-2 rounded-full glass border border-[#ff3b3b]/30",
          )}
          animate={{
            rotate: -360,
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        <motion.div
          className="absolute inset-4 rounded-full bg-gradient-to-r from-[#ff3b3b] to-[#00f5ff] opacity-60"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.6, 1, 0.6],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
    </div>
  )
}

export function GlitchLoader({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center", className)}>
      <div className="relative">
        <motion.div
          className="text-4xl font-bold text-[#00f5ff] glitch-text"
          data-text="LOADING"
          animate={{
            opacity: [1, 0.8, 1],
          }}
          transition={{
            duration: 0.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          LOADING
        </motion.div>
      </div>
    </div>
  )
}

export function ParticleLoader({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center", className)}>
      <div className="relative w-16 h-16">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-[#ff3b3b] rounded-full"
            style={{
              left: "50%",
              top: "50%",
              transformOrigin: "0 20px",
            }}
            animate={{
              rotate: [0, 360],
              scale: [1, 0.5, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.25,
              ease: "easeInOut"
            }}
            initial={{
              rotate: i * 45,
            }}
          />
        ))}
      </div>
    </div>
  )
}