"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card as EnhancedCard } from "@/components/ui/enhanced-card"
import { BackgroundParticles } from "@/components/ui/particles-demo"
import Link from "next/link"

export default function ArchitecturePage() {
  return (
    <div className="min-h-screen bg-[#f3f1ea] text-black relative">
      {/* Hero Section */}
      <section className="px-4 py-32 bg-[#f3f1ea] relative">
        <BackgroundParticles />
        
        {/* Subtle brutalist accents */}
        <div className="absolute top-20 left-20 w-16 h-16 bg-black opacity-10 rotate-12"></div>
        <div className="absolute bottom-20 right-20 w-12 h-24 bg-black opacity-10"></div>
        
        <div className="mx-auto max-w-7xl relative z-10">
          <Link href="/">
            <Button 
              variant="outline" 
              className="mb-8 border-2 border-black bg-white text-black font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all duration-200"
            >
              ← Back to Home
            </Button>
          </Link>

          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="mb-16 text-center"
          >
            <h1 className="mb-6 text-5xl font-black md:text-7xl text-black relative">
              <span className="relative">
                System Architecture
                {/* Minimal highlight accent */}
                <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent opacity-30"></div>
              </span>
            </h1>
            <p className="mx-auto max-w-3xl text-xl text-gray-700 font-medium bg-white border-2 border-black/10 px-8 py-4 shadow-sm">
              A comprehensive view of the Aegis Smart Protocol autonomous disaster relief system
            </p>
          </motion.div>

          <div className="grid gap-12">
            <ArchitectureSection
              title="Data Ingestion Layer"
              description="Real-time monitoring of global disaster events from multiple trusted sources"
              components={[
                "GDACS Global Disaster Alert System",
                "ReliefWeb API",
                "USGS Earthquake Feed",
                "WHO Emergency Events Database",
              ]}
              variant="dots"
              delay={0.1}
            />

            <ArchitectureSection
              title="AI Detection Engine"
              description="Machine learning models that analyze and classify disaster severity"
              components={[
                "Natural Language Processing for event classification",
                "Severity scoring algorithm",
                "Geographic impact analysis",
                "Real-time alert generation",
              ]}
              variant="gradient"
              delay={0.2}
            />

            <ArchitectureSection
              title="Fraud Prevention System"
              description="Multi-layered verification to ensure aid reaches legitimate victims"
              components={[
                "ML-based anomaly detection",
                "Duplicate claim prevention",
                "Geographic verification",
                "Behavioral analysis patterns",
              ]}
              variant="lifted"
              delay={0.3}
            />

            <ArchitectureSection
              title="Identity Layer"
              description="Decentralized identity using soulbound NFTs for victim verification"
              components={[
                "Soulbound token minting",
                "Biometric hash storage",
                "Non-transferable credentials",
                "Privacy-preserving verification",
              ]}
              variant="corners"
              delay={0.4}
            />

            <ArchitectureSection
              title="Smart Contract Layer"
              description="Autonomous fund disbursement with built-in governance and transparency"
              components={[
                "Escrow contract management",
                "Automated disbursement triggers",
                "Multi-signature governance",
                "Emergency pause mechanisms",
              ]}
              variant="plus"
              delay={0.5}
            />

            <ArchitectureSection
              title="Settlement Layer"
              description="Fast, low-cost stablecoin transfers directly to victim wallets"
              components={[
                "USDC settlement on Ethereum L2",
                "Cross-chain bridge support",
                "Gas optimization",
                "Instant wallet creation",
              ]}
              variant="neubrutalism"
              delay={0.6}
            />
          </div>

          {/* Final CTA with brutalist style */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
            className="mt-20 text-center"
          >
            <h2 className="mb-8 text-3xl font-black text-black">
              <span className="relative">
                Ready to see it in action?
                <div className="absolute -bottom-1 left-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent opacity-30"></div>
              </span>
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/dashboard">
                <Button 
                  size="xl" 
                  className="bg-black text-white font-bold text-lg border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all duration-200"
                >
                  View Live Dashboard
                </Button>
              </Link>
              <Link href="/">
                <Button
                  size="xl"
                  variant="outline"
                  className="border-2 border-black bg-white text-black font-bold text-lg shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all duration-200"
                >
                  Back to Home
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

function ArchitectureSection({
  title,
  description,
  components,
  variant,
  delay,
}: {
  title: string
  description: string
  components: string[]
  variant: "default" | "dots" | "gradient" | "plus" | "neubrutalism" | "inner" | "lifted" | "corners"
  delay: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
    >
      <EnhancedCard
        variant={variant}
        className="p-8 transition-all hover:scale-[1.02] duration-300"
      >
        <h2 className="mb-4 text-3xl font-black text-black uppercase tracking-tight">{title}</h2>
        <p className="mb-6 text-gray-700 font-semibold text-lg leading-relaxed">{description}</p>
        <ul className="grid gap-4 md:grid-cols-2">
          {components.map((component, index) => (
            <li key={component} className="flex items-start gap-3 text-black font-medium">
              <div className="h-3 w-3 flex-shrink-0 rounded-full bg-black mt-1" />
              <span>{component}</span>
            </li>
          ))}
        </ul>
      </EnhancedCard>
    </motion.div>
  )
}
