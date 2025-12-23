"use client"

import createGlobe, { COBEOptions } from "cobe"
import { useCallback, useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"

// Disaster locations with real coordinates - White & Black theme
const DISASTER_GLOBE_CONFIG: COBEOptions = {
  width: 800,
  height: 800,
  onRender: () => {},
  devicePixelRatio: 2,
  phi: 0,
  theta: 0.3,
  dark: 0, // Light theme
  diffuse: 0.8,
  mapSamples: 16000,
  mapBrightness: 1.5,
  baseColor: [0.9, 0.9, 0.9], // Light gray
  markerColor: [0, 0, 0], // Black markers
  glowColor: [0.5, 0.5, 0.5], // Gray glow
  markers: [
    // Recent major disasters
    { location: [36.2048, 138.2529], size: 0.08 }, // Japan - Earthquakes
    { location: [37.0902, -95.7129], size: 0.06 }, // USA - Tornadoes
    { location: [-25.2744, 133.7751], size: 0.07 }, // Australia - Wildfires
    { location: [20.5937, 78.9629], size: 0.05 }, // India - Floods
    { location: [56.1304, -106.3468], size: 0.04 }, // Canada - Wildfires
    { location: [39.9334, 32.8597], size: 0.06 }, // Turkey - Earthquakes
    { location: [33.8869, 9.5375], size: 0.05 }, // Tunisia - Floods
    { location: [-14.2350, -51.9253], size: 0.07 }, // Brazil - Floods
    { location: [15.7801, -90.2308], size: 0.06 }, // Guatemala - Volcanic activity
    { location: [-6.2088, 106.8456], size: 0.05 }, // Indonesia - Tsunamis
  ],
}

export function DisasterGlobe({
  className,
  config = DISASTER_GLOBE_CONFIG,
}: {
  className?: string
  config?: COBEOptions
}) {
  let phi = 0
  let width = 0
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pointerInteracting = useRef(null)
  const pointerInteractionMovement = useRef(0)
  const [r, setR] = useState(0)

  const updatePointerInteraction = (value: any) => {
    pointerInteracting.current = value
    if (canvasRef.current) {
      canvasRef.current.style.cursor = value ? "grabbing" : "grab"
    }
  }

  const updateMovement = (clientX: any) => {
    if (pointerInteracting.current !== null) {
      const delta = clientX - pointerInteracting.current
      pointerInteractionMovement.current = delta
      setR(delta / 200)
    }
  }

  const onRender = useCallback(
    (state: Record<string, any>) => {
      if (!pointerInteracting.current) phi += 0.003 // Slower rotation
      state.phi = phi + r
      state.width = width * 2
      state.height = width * 2
    },
    [r],
  )

  const onResize = () => {
    if (canvasRef.current) {
      width = canvasRef.current.offsetWidth
    }
  }

  useEffect(() => {
    window.addEventListener("resize", onResize)
    onResize()

    const globe = createGlobe(canvasRef.current!, {
      ...config,
      width: width * 2,
      height: width * 2,
      onRender,
    })

    setTimeout(() => (canvasRef.current!.style.opacity = "1"), 100)
    return () => globe.destroy()
  }, [config, onRender])

  return (
    <div
      className={cn(
        "relative mx-auto aspect-[1/1] w-full max-w-[600px]",
        className,
      )}
    >
      <canvas
        className={cn(
          "size-full opacity-0 transition-opacity duration-1000 [contain:layout_paint_size]",
        )}
        ref={canvasRef}
        onPointerDown={(e) =>
          updatePointerInteraction(
            e.clientX - pointerInteractionMovement.current,
          )
        }
        onPointerUp={() => updatePointerInteraction(null)}
        onPointerOut={() => updatePointerInteraction(null)}
        onMouseMove={(e) => updateMovement(e.clientX)}
        onTouchMove={(e) =>
          e.touches[0] && updateMovement(e.touches[0].clientX)
        }
      />
    </div>
  )
}

export function GlobeSection() {
  return (
    <section className="px-4 py-32 relative overflow-hidden bg-white">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-balance text-4xl font-bold leading-tight md:text-6xl mb-6 text-black clean-text">
              Global disaster monitoring in real-time
            </h2>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Our AI continuously monitors disaster feeds from around the world, 
              detecting emergencies as they happen and automatically triggering 
              our relief protocol within minutes.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-black subtle-glow" />
                <span className="text-gray-700">Active disaster zones</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-gray-600 subtle-glow" />
                <span className="text-gray-700">AI monitoring coverage</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-gray-400 subtle-glow" />
                <span className="text-gray-700">Relief funds deployed</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="glass-ultra rounded-3xl p-8 backdrop-blur-xl border border-black/20 shadow-2xl relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-black/5 via-transparent to-white/10" />
              <DisasterGlobe className="relative z-10" />
              
              {/* Floating stats */}
              <div className="absolute top-4 right-4 glass rounded-lg p-3 border border-black/20">
                <div className="text-sm text-gray-600">Active Monitoring</div>
                <div className="text-xl font-bold text-black">24/7</div>
              </div>
              
              <div className="absolute bottom-4 left-4 glass rounded-lg p-3 border border-black/20">
                <div className="text-sm text-gray-600">Response Time</div>
                <div className="text-xl font-bold text-black">&lt;5min</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}