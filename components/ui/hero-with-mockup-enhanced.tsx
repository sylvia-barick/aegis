"use client"

import * as React from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { ArrowRight } from "lucide-react"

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
        className={cn("flex flex-col items-center justify-center min-h-screen bg-[#f3f1ea] px-4", className)}
        {...props}
      >
        {eyebrow && (
          <div className="relative mb-8">
            <p className="font-sans uppercase tracking-[0.51em] leading-[133%] text-center text-base md:text-[19px] text-black animate-appear opacity-0 max-w-2xl mx-auto">
              {eyebrow}
            </p>
            {/* Subtle accent line */}
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500"></div>
          </div>
        )}
        
        <h1 className="text-4xl md:text-[64px] leading-tight md:leading-[83px] text-center text-[#000000] animate-appear opacity-0 delay-100 max-w-6xl mx-auto">
          <span className="relative">
            {title}
            {/* Minimal highlight accent */}
            <div className="absolute -bottom-1 left-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent opacity-30"></div>
          </span>
        </h1>
        
        {subtitle && (
          <p className="text-lg md:text-[28px] text-center font-sans font-light mt-[25px] mb-[48px] leading-[133%] text-[#000000] animate-appear opacity-0 delay-300 max-w-4xl mx-auto">
            {subtitle}
          </p>
        )}
        
        {ctaText && ctaLink && (
          <div className="flex justify-center animate-appear opacity-0 delay-500">
            <Link href={ctaLink}>
              <div className="group relative inline-flex items-center bg-[#000000] text-[#ffffff] rounded-[10px] hover:bg-[#000000]/90 transition-all duration-300 font-sans w-[227px] h-[49px]">
                {/* Subtle color accent on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-purple-500/0 to-pink-500/0 group-hover:from-blue-500/10 group-hover:via-purple-500/10 group-hover:to-pink-500/10 rounded-[10px] transition-all duration-300"></div>
                
                <div className="relative flex items-center justify-between w-full pl-[22px] pr-[17px]">
                  <span className="text-[19px] whitespace-nowrap">{ctaText}</span>
                  <div className="flex items-center gap-[14px]">
                    <ArrowRight className="w-[36px] h-[15px] group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>
          </div>
        )}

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