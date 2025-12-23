"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import {
  NotepadTextDashed,
  Twitter,
  Linkedin,
  Github,
  Mail,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface FooterLink {
  label: string
  href: string
}

interface SocialLink {
  icon: React.ReactNode
  href: string
  label: string
}

interface FooterProps {
  brandName?: string
  brandDescription?: string
  socialLinks?: SocialLink[]
  navLinks?: FooterLink[]
  creatorName?: string
  creatorUrl?: string
  brandIcon?: React.ReactNode
  className?: string
}

export const Footer = ({
  brandName = "YourBrand",
  brandDescription = "Your description here",
  socialLinks = [],
  navLinks = [],
  creatorName,
  creatorUrl,
  brandIcon,
  className,
}: FooterProps) => {
  const [currentYear, setCurrentYear] = useState(2024)

  useEffect(() => {
    setCurrentYear(new Date().getFullYear())
  }, [])
  return (
    <section className={cn("relative w-full mt-0 overflow-hidden", className)}>
      <footer className="bg-gray-50 text-black mt-20 relative border-t-4 border-black">
        {/* Brutalist geometric accents */}
        <div className="absolute top-0 left-0 w-16 h-16 bg-yellow-400"></div>
        <div className="absolute top-0 right-0 w-12 h-24 bg-black"></div>
        <div className="absolute bottom-0 left-1/4 w-20 h-8 bg-yellow-400"></div>
        
        <div className="max-w-7xl flex flex-col justify-between mx-auto min-h-[30rem] sm:min-h-[35rem] md:min-h-[40rem] relative p-4 py-10 z-10">
          <div className="flex flex-col mb-12 sm:mb-20 md:mb-0 w-full">
            <div className="w-full flex flex-col items-center">
              <div className="space-y-2 flex flex-col items-center flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-black text-3xl font-black border-2 border-black bg-yellow-300 px-4 py-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    {brandName}
                  </span>
                </div>
                <p className="text-gray-700 font-semibold text-center w-full max-w-sm sm:w-96 px-4 sm:px-0 bg-white border-2 border-black/10 py-3 shadow-sm">
                  {brandDescription}
                </p>
              </div>
              {socialLinks.length > 0 && (
                <div className="flex mb-8 mt-3 gap-4">
                  {socialLinks.map((link, index) => (
                    <Link
                      key={index}
                      href={link.href}
                      className="text-gray-600 hover:text-black transition-colors border-2 border-black/20 hover:border-black p-2 bg-white hover:bg-yellow-300 shadow-sm hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <div className="w-6 h-6 hover:scale-110 duration-300">
                        {link.icon}
                      </div>
                      <span className="sr-only">{link.label}</span>
                    </Link>
                  ))}
                </div>
              )}
              {navLinks.length > 0 && (
                <div className="flex flex-wrap justify-center gap-4 text-sm font-medium text-gray-700 max-w-full px-4">
                  {navLinks.map((link, index) => (
                    <Link
                      key={index}
                      className="hover:text-black duration-300 hover:font-bold border-b-2 border-transparent hover:border-black pb-1"
                      href={link.href}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="mt-20 md:mt-24 flex flex-col gap-2 md:gap-1 items-center justify-center md:flex-row md:items-center md:justify-between px-4 md:px-0 border-t-2 border-black/20 pt-8">
            <p className="text-base text-gray-700 text-center md:text-left bg-white px-4 py-2 border-2 border-black/10 shadow-sm">
              ©{currentYear} {brandName}. All rights reserved.
            </p>
            {creatorName && creatorUrl && (
              <nav className="flex gap-4">
                <Link
                  href={creatorUrl}
                  target="_blank"
                  className="text-base text-gray-700 hover:text-black transition-colors duration-300 hover:font-bold border-2 border-black/20 hover:border-black px-3 py-1 bg-white hover:bg-yellow-300 shadow-sm hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                >
                  Crafted by {creatorName}
                </Link>
              </nav>
            )}
          </div>
        </div>
        {/* Large background text - Off-white theme */}
        <div
          className="bg-gradient-to-b from-black/10 via-black/5 to-transparent bg-clip-text text-transparent leading-none absolute left-1/2 -translate-x-1/2 bottom-40 md:bottom-32 font-extrabold tracking-tighter pointer-events-none select-none text-center px-4"
          style={{
            fontSize: 'clamp(3rem, 12vw, 10rem)',
            maxWidth: '95vw'
          }}
        >
          {brandName.toUpperCase()}
        </div>
        {/* Bottom logo - Off-white theme */}
        <div className="absolute hover:border-black duration-400 drop-shadow-[0_0px_20px_rgba(0,0,0,0.1)] bottom-24 md:bottom-20 backdrop-blur-sm rounded-3xl bg-white border-2 border-black/20 hover:bg-yellow-300 left-1/2 flex items-center justify-center p-3 -translate-x-1/2 z-10 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
          <div className="w-12 sm:w-16 md:w-24 h-12 sm:h-16 md:h-24 bg-gradient-to-br from-black to-gray-800 rounded-2xl flex items-center justify-center shadow-lg border-2 border-black">
            {brandIcon || (
              <NotepadTextDashed className="w-8 sm:w-10 md:w-14 h-8 sm:h-10 md:h-14 text-white drop-shadow-lg" />
            )}
          </div>
        </div>
        {/* Bottom line - Off-white theme */}
        <div className="absolute bottom-32 sm:bottom-34 backdrop-blur-sm h-1 bg-gradient-to-r from-transparent via-black/30 to-transparent w-full left-1/2 -translate-x-1/2"></div>
        {/* Bottom shadow - Off-white theme */}
        <div className="bg-gradient-to-t from-gray-50 via-gray-50/80 blur-[1em] to-gray-50/40 absolute bottom-28 w-full h-24"></div>
      </footer>
    </section>
  )
}