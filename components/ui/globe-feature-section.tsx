"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import createGlobe, { COBEOptions } from "cobe"
import { useCallback, useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"
import Link from "next/link"

export default function Featured_05() {
  return (
    <section id="architecture" className="relative w-full mx-auto overflow-hidden rounded-3xl bg-[#f3f1ea] border border-gray-200 dark:border-gray-800 shadow-md px-6 py-16 md:px-16 md:py-24">
      <div className="flex flex-col-reverse items-center justify-between gap-10 md:flex-row">
        <div className="z-10 max-w-xl text-left">
          <h1 className="text-3xl font-normal text-gray-900 dark:text-white">
            Global Coverage with <span className="text-primary">Aegis Protocol</span>{" "}
            <span className="text-gray-500 dark:text-gray-400">
              Real-time disaster monitoring across the globe. Our AI-powered system detects emergencies and deploys aid instantly to affected regions worldwide.
            </span>
          </h1>
          <Link href="/dashboard">
            <Button className="mt-6 inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2 text-sm font-semibold text-background transition hover:bg-black">
              View Live Dashboard <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
        <div className="relative h-[180px] w-full max-w-xl">
          <Globe className="absolute -bottom-20 -right-40 scale-150" />
        </div>
      </div>
    </section>
  );
}

const GLOBE_CONFIG: COBEOptions = {
  width: 800,
  height: 800,
  onRender: () => {},
  devicePixelRatio: 2,
  phi: 0,
  theta: 0.3,
  dark: 0,
  diffuse: 0.4,
  mapSamples: 16000,
  mapBrightness: 1.2,
  baseColor: [1, 1, 1],
  markerColor: [255 / 255, 59 / 255, 59 / 255], // Red for disaster zones
  glowColor: [1, 1, 1],
  markers: [
    // Major disaster-prone regions
    { location: [39.9042, 116.4074], size: 0.08 }, // Beijing, China - Earthquakes
    { location: [35.6762, 139.6503], size: 0.1 }, // Tokyo, Japan - Earthquakes/Tsunamis
    { location: [37.7749, -122.4194], size: 0.07 }, // San Francisco, USA - Earthquakes
    { location: [19.4326, -99.1332], size: 0.09 }, // Mexico City, Mexico - Earthquakes
    { location: [41.0082, 28.9784], size: 0.06 }, // Istanbul, Turkey - Earthquakes
    { location: [23.8103, 90.4125], size: 0.08 }, // Dhaka, Bangladesh - Floods
    { location: [14.5995, 120.9842], size: 0.07 }, // Manila, Philippines - Typhoons
    { location: [-6.2088, 106.8456], size: 0.06 }, // Jakarta, Indonesia - Floods/Earthquakes
    { location: [19.076, 72.8777], size: 0.08 }, // Mumbai, India - Floods/Cyclones
    { location: [-23.5505, -46.6333], size: 0.07 }, // São Paulo, Brazil - Floods
    { location: [33.4484, -112.0740], size: 0.05 }, // Phoenix, USA - Wildfires
    { location: [-33.8688, 151.2093], size: 0.06 }, // Sydney, Australia - Wildfires
  ],
}

export function Globe({
  className,
  config = GLOBE_CONFIG,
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
      if (!pointerInteracting.current) phi += 0.005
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

    setTimeout(() => (canvasRef.current!.style.opacity = "1"))
    return () => globe.destroy()
  }, [])

  return (
    <div
      className={cn(
        "absolute inset-0 mx-auto aspect-[1/1] w-full max-w-[600px]",
        className,
      )}
    >
      <canvas
        className={cn(
          "size-full opacity-0 transition-opacity duration-500 [contain:layout_paint_size]",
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