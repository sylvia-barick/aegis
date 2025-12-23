"use client"

import { useEffect, useState } from "react"
import { Particles } from "@/components/ui/particles"

export function ParticlesDemo() {
  const [color, setColor] = useState("#000000")

  useEffect(() => {
    // Since we're using a white background theme, use black particles
    setColor("#000000")
  }, [])

  return (
    <div className="relative flex h-[400px] w-full flex-col items-center justify-center overflow-hidden bg-white">
      <span className="pointer-events-none whitespace-pre-wrap bg-gradient-to-b from-black to-gray-600 bg-clip-text text-center text-6xl md:text-8xl font-bold leading-none text-transparent">
        AEGIS
      </span>
      <span className="pointer-events-none whitespace-pre-wrap text-center text-lg md:text-xl font-medium text-gray-600 mt-4">
        Smart Protocol
      </span>
      <Particles
        className="absolute inset-0"
        quantity={80}
        ease={80}
        color={color}
        refresh
      />
    </div>
  )
}

// Alternative version for hero sections
export function HeroParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <Particles
        className="absolute inset-0"
        quantity={50}
        ease={70}
        color="#000000"
        staticity={30}
        size={0.8}
      />
    </div>
  )
}

// Subtle background particles for sections
export function BackgroundParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <Particles
        className="absolute inset-0"
        quantity={30}
        ease={50}
        color="#000000"
        staticity={80}
        size={0.3}
        vx={0.1}
        vy={0.1}
      />
    </div>
  )
}