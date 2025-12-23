"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card as EnhancedCard } from "@/components/ui/enhanced-card"
import { Hero } from "@/components/ui/hero-with-mockup-enhanced"
import { MarqueeEffectDemo } from "@/components/ui/marquee-demo"
import { BackgroundParticles } from "@/components/ui/particles-demo"
import { RevealImageListDemo } from "@/components/ui/reveal-images-demo"
import Featured_05 from "@/components/ui/globe-feature-section"
import { ArchitecturePipeline } from "@/components/ui/architecture-pipeline"
import { BentoCard } from "@/components/ui/animated-gradient-demo"
import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f3f1ea] text-black relative">
      {/* Aegis Hero Section */}
      <Hero
        eyebrow="INTRODUCING AEGIS PROTOCOL"
        title={
          <>
            <div className="whitespace-nowrap">
              <span className="font-serif font-normal">Autonomous disaster </span>
              <span className="font-serif font-normal italic">response, </span>
              <span className="font-serif font-normal">powered by</span>
            </div>
            <div className="font-serif font-normal">AI and blockchain</div>
          </>
        }
        subtitle="Aegis Protocol delivers instant, transparent aid distribution when disasters strike anywhere in the world"
        ctaText="View Live Demo"
        ctaLink="/dashboard"
      />

      {/* Marquee Effect */}
      <MarqueeEffectDemo />

      {/* The Solution */}
      <section className="px-4 py-32 bg-[#f3f1ea] relative">
        <BackgroundParticles />
        <div className="mx-auto max-w-7xl relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 text-center text-4xl font-bold md:text-5xl text-black"
          >
            A fully autonomous disaster response system
          </motion.h2>

          <div className="grid gap-12 lg:grid-cols-2 items-center">
            {/* Solution Cards */}
            <div className="grid gap-6 md:grid-cols-2">
              <SolutionCard
                title="Detect"
                description="AI monitors global disaster feeds"
                delay={0}
                variant="dots"
              />
              <SolutionCard
                title="Verify"
                description="ML fraud detection + identity NFTs"
                delay={0.1}
                variant="corners"
              />
              <SolutionCard
                title="Disburse"
                description="Smart contracts release funds instantly"
                delay={0.2}
                variant="lifted"
              />
              <SolutionCard
                title="Audit"
                description="Public, immutable transaction trail"
                delay={0.3}
                variant="gradient"
              />
            </div>

            {/* Reveal Images */}
            <div className="flex justify-center lg:justify-end">
              <RevealImageListDemo />
            </div>
          </div>
        </div>
      </section>

      {/* Global Disaster Monitoring */}
      <Featured_05 />

      {/* System Architecture */}
      <ArchitecturePipeline />

      {/* Why This Matters */}
      <section className="px-4 py-32 bg-[#f3f1ea] relative">
        <BackgroundParticles />
        <div className="mx-auto max-w-4xl text-center relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-balance text-4xl font-bold md:text-6xl text-black"
          >
            Transparency isn't a feature. It's a requirement.
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="grid gap-6 text-left md:grid-cols-2"
          >
            <ValueCard text="Every transaction auditable" variant="plus" />
            <ValueCard text="No duplicate claims" variant="corners" />
            <ValueCard text="No middlemen" variant="plus" />
            <ValueCard text="No black boxes" variant="corners" />
          </motion.div>
        </div>
      </section>

      {/* Metrics */}
      <section id="security" className="px-4 py-32 bg-[#f3f1ea] relative">
        <BackgroundParticles />
        <div className="mx-auto max-w-7xl relative z-10">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 h-64">
            <BentoCard
              title="Average Disbursement"
              value="3.2 min"
              subtitle="Lightning fast response"
              colors={["#ff3b3b", "#ff6b6b", "#ff9999"]}
              delay={0.1}
            />
            <BentoCard
              title="Fraud Detection Accuracy"
              value="92%"
              subtitle="AI-powered verification"
              colors={["#8B5CF6", "#A78BFA", "#C4B5FD"]}
              delay={0.2}
            />
            <BentoCard
              title="Live Disaster Coverage"
              value="Global"
              subtitle="24/7 monitoring worldwide"
              colors={["#00f5ff", "#66d9ef", "#99e6ff"]}
              delay={0.3}
            />
            <BentoCard
              title="On-Chain Traceability"
              value="100%"
              subtitle="Complete transparency"
              colors={["#10b981", "#34d399", "#6ee7b7"]}
              delay={0.4}
            />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-4 py-32 bg-[#f3f1ea] relative">
        <BackgroundParticles />
        
        {/* Subtle brutalist accents */}
        <div className="absolute top-20 left-20 w-16 h-16 bg-black opacity-10 rotate-12"></div>
        <div className="absolute bottom-20 right-20 w-12 h-24 bg-black opacity-10"></div>
        
        <div className="mx-auto max-w-4xl text-center relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-balance text-4xl font-black md:text-6xl text-black relative"
          >
            <span className="relative">
              This is what emergency aid should look like in 
              <span className="bg-yellow-300 px-3 py-1 mx-2 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] inline-block font-black">
                2025
              </span>
            </span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center justify-center gap-6 sm:flex-row"
          >
            <Link href="/dashboard">
              <Button 
                size="xl" 
                className="bg-black text-white font-bold text-lg border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all duration-200"
              >
                Enter Live Demo
              </Button>
            </Link>
            
            <Link href="/architecture">
              <Button
                size="xl"
                variant="outline"
                className="border-2 border-black bg-white text-black font-bold text-lg shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all duration-200"
              >
                Explore Smart Contracts
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

function SolutionCard({
  title,
  description,
  delay,
  variant = "default",
}: {
  title: string
  description: string
  delay: number
  variant?: "default" | "dots" | "gradient" | "plus" | "neubrutalism" | "inner" | "lifted" | "corners"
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
        title={title}
        description={description}
        className="h-full transition-all hover:scale-105"
      />
    </motion.div>
  )
}

function ValueCard({
  text,
  variant = "default"
}: {
  text: string
  variant?: "default" | "dots" | "gradient" | "plus" | "neubrutalism" | "inner" | "lifted" | "corners"
}) {
  return (
    <EnhancedCard
      variant={variant}
      className="transition-all hover:scale-105"
    >
      <div className="flex items-center gap-3">
        <div className="h-2 w-2 rounded-full bg-black subtle-glow" />
        <span className="text-lg text-gray-700">{text}</span>
      </div>
    </EnhancedCard>
  )
}

