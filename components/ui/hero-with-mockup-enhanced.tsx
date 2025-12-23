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
          <p className="font-sans uppercase tracking-[0.51em] leading-[133%] text-center text-base md:text-[19px] mb-8 text-[#000000] animate-appear opacity-0 max-w-2xl mx-auto">
            {eyebrow}
          </p>
        )}
        
        <h1 className="text-4xl md:text-[64px] leading-tight md:leading-[83px] text-center text-[#000000] animate-appear opacity-0 delay-100 max-w-6xl mx-auto">
          {title}
        </h1>
        
        {subtitle && (
          <p className="text-lg md:text-[28px] text-center font-sans font-light mt-[25px] mb-[48px] leading-[133%] text-[#000000] animate-appear opacity-0 delay-300 max-w-4xl mx-auto">
            {subtitle}
          </p>
        )}
        
        {ctaText && ctaLink && (
          <div className="flex justify-center animate-appear opacity-0 delay-500">
            <Link href={ctaLink}>
              <div className="inline-flex items-center bg-[#000000] text-[#ffffff] rounded-[10px] hover:bg-[#000000]/90 transition-colors font-sans w-[227px] h-[49px]">
                <div className="flex items-center justify-between w-full pl-[22px] pr-[17px]">
                  <span className="text-[19px] whitespace-nowrap">{ctaText}</span>
                  <div className="flex items-center gap-[14px]">
                    <ArrowRight className="w-[36px] h-[15px]" />
                  </div>
                </div>
              </div>
            </Link>
          </div>
        )}
      </div>
    )
  }
)

Hero.displayName = "Hero"

export { Hero }