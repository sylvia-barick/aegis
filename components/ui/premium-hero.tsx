"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function PremiumHero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-100">
      {/* Subtle background texture and vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.02)_100%)]" />
      <div 
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />
      
      {/* Main content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            duration: 0.8, 
            ease: [0.21, 0.47, 0.32, 0.98],
            delay: 0.1 
          }}
          className="space-y-8"
        >
          {/* Headline */}
          <h1 className="hero-headline text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-gray-900 leading-[0.9]">
            Autonomous disaster relief.{" "}
            <span className="block">Triggered by reality.</span>{" "}
            <span className="block">Settled on-chain.</span>
          </h1>
          
          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 0.7, 
              ease: [0.21, 0.47, 0.32, 0.98],
              delay: 0.3 
            }}
            className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-medium"
          >
            AI agents monitor real-world disaster signals, reach cryptographic consensus, 
            verify victims on-chain, and autonomously disburse emergency funds—without 
            governments, intermediaries, or delays.
          </motion.p>
          
          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 0.6, 
              ease: [0.21, 0.47, 0.32, 0.98],
              delay: 0.5 
            }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4"
          >
            <Link href="/architecture">
              <motion.div
                whileHover={{ 
                  y: -2,
                  scale: 1.02,
                  transition: { duration: 0.2, ease: "easeOut" }
                }}
                whileTap={{ scale: 0.98 }}
              >
                <Button 
                  size="lg"
                  className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-200 rounded-lg"
                >
                  Launch Architecture Viewer
                </Button>
              </motion.div>
            </Link>
            
            <Link href="/simulate">
              <motion.div
                whileHover={{ 
                  y: -2,
                  scale: 1.02,
                  transition: { duration: 0.2, ease: "easeOut" }
                }}
                whileTap={{ scale: 0.98 }}
              >
                <Button 
                  variant="outline"
                  size="lg"
                  className="border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400 px-8 py-4 text-base font-semibold shadow-sm hover:shadow-md transition-all duration-200 rounded-lg"
                >
                  Simulate a Disaster Event
                </Button>
              </motion.div>
            </Link>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Subtle bottom fade for clean transition */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white/80 to-transparent pointer-events-none" />
    </section>
  )
}