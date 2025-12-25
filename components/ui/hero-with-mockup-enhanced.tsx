"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { cn } from "@/lib/utils"
import { ArrowRight } from "lucide-react"
import { WorldMap } from "./world-map"

interface HeroProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  title: React.ReactNode
  subtitle?: string
  eyebrow?: string
  ctaText?: string
  ctaLink?: string
}

const Hero = React.forwardRef<HTMLDivElement, HeroProps>(
  ({ className, title, subtitle, eyebrow, ctaText, ctaLink, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("min-h-screen bg-[#f3f1ea] relative overflow-hidden", className)}
        {...props}
      >
        {/* WorldMap Background Effect */}
        <div className="absolute inset-0 w-full h-full opacity-40 z-0">
          <div className="w-full h-full scale-150 -translate-y-10">
            <WorldMap
              dots={[
                {
                  start: { lat: 40.7128, lng: -74.0060 }, // New York
                  end: { lat: 35.6762, lng: 139.6503 }, // Tokyo
                },
                {
                  start: { lat: 51.5074, lng: -0.1278 }, // London
                  end: { lat: -33.8688, lng: 151.2093 }, // Sydney
                },
                {
                  start: { lat: 37.7749, lng: -122.4194 }, // San Francisco
                  end: { lat: 55.7558, lng: 37.6176 }, // Moscow
                },
                {
                  start: { lat: 28.6139, lng: 77.2090 }, // New Delhi
                  end: { lat: -1.2921, lng: 36.8219 }, // Nairobi
                },
                {
                  start: { lat: -23.5505, lng: -46.6333 }, // São Paulo
                  end: { lat: 31.2304, lng: 121.4737 }, // Shanghai
                },
                {
                  start: { lat: 64.2008, lng: -149.4937 }, // Alaska
                  end: { lat: -15.7975, lng: -47.8919 }, // Brazil
                }
              ]}
              lineColor="#3b82f6"
            />
          </div>
        </div>

        <div className="grid lg:grid-cols-2 items-center min-h-screen relative z-10">
          {/* Left side - Image */}
          <div className="relative order-2 lg:order-1 h-screen -ml-4 lg:ml-0 z-20">
            <div className="relative w-[75%] h-[75%]
 mt-20 ml-[-6.5rem]
 flex items-center justify-center">
              <Image
                src="/bg2.png"
                alt="AEGIS Protocol Background"
                fill
                className="object-contain transform -rotate-45"
                style={{ objectPosition: 'center center' }}
                priority
              />
            </div>
          </div>

          {/* Right side - Content */}
          <div className="order-1 lg:order-2 flex flex-col justify-center items-start text-left
 space-y-4 lg:space-y-6 pl-0 pr-6
 py-8 lg:py-0">
            {eyebrow && (
              <div className="relative">
                <p className="font-sans uppercase tracking-[0.3em] lg:tracking-[0.51em] leading-[120%] text-sm md:text-base lg:text-[17px] text-black animate-appear opacity-0">
                  {eyebrow}
                </p>
                {/* Subtle accent line */}
                <div className="absolute -bottom-2 left-0 w-12 lg:w-16 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500"></div>
              </div>
            )}

            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl leading-tight lg:leading-[1.1] text-[#000000] animate-appear opacity-0 delay-100">
              <span className="relative">
                {title}
                {/* Minimal highlight accent */}
                <div className="absolute -bottom-1 left-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent opacity-30"></div>
              </span>
            </h1>

            {subtitle && (
              <p className="text-base md:text-lg lg:text-xl font-sans font-light leading-[130%] text-[#000000] animate-appear opacity-0 delay-300 max-w-xl lg:max-w-2xl">
                {subtitle}
              </p>
            )}

            {ctaText && ctaLink && (
              <div className="animate-appear opacity-0 delay-500 pt-2 flex justify-center w-full -translate-x-19">

                <Link href={ctaLink}>
                  <div className="group relative inline-flex items-center bg-[#000000] text-[#ffffff] rounded-[10px] hover:bg-[#000000]/90 transition-all duration-300 font-sans w-[200px] lg:w-[227px] h-[45px] lg:h-[49px]">
                    {/* Subtle color accent on hover */}
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-purple-500/0 to-pink-500/0 group-hover:from-blue-500/10 group-hover:via-purple-500/10 group-hover:to-pink-500/10 rounded-[10px] transition-all duration-300"></div>

                    <div className="relative flex items-center justify-between w-full pl-[18px] lg:pl-[22px] pr-[14px] lg:pr-[17px]">
                      <span className="text-[16px] lg:text-[19px] whitespace-nowrap">{ctaText}</span>
                      <div className="flex items-center gap-[10px] lg:gap-[14px]">
                        <ArrowRight className="w-[30px] lg:w-[36px] h-[12px] lg:h-[15px] group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Minimal floating accents - very subtle */}
        <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-blue-400 rounded-full opacity-40"></div>
        <div className="absolute top-1/3 right-1/4 w-1 h-1 bg-purple-400 rounded-full opacity-40"></div>
        <div className="absolute bottom-1/4 right-1/3 w-1 h-1 bg-pink-400 rounded-full opacity-40"></div>
      </div>
    )
  }
)

Hero.displayName = "Hero"

export { Hero }