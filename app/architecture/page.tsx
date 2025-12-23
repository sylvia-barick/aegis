"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"

export default function ArchitecturePage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <Link href="/">
          <Button variant="ghost" className="mb-8 text-gray-400 hover:text-white">
            ← Back to Home
          </Button>
        </Link>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-16 text-center">
          <h1 className="mb-6 text-5xl font-bold md:text-7xl">System Architecture</h1>
          <p className="mx-auto max-w-3xl text-xl text-gray-400">
            A comprehensive view of the Aegis Smart Protocol autonomous disaster relief protocol
          </p>
        </motion.div>

        <div className="grid gap-8">
          <ArchitectureSection
            title="Data Ingestion Layer"
            description="Real-time monitoring of global disaster events from multiple trusted sources"
            components={[
              "GDACS Global Disaster Alert System",
              "ReliefWeb API",
              "USGS Earthquake Feed",
              "WHO Emergency Events Database",
            ]}
            color="cyan"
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
            color="amber"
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
            color="red"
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
            color="cyan"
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
            color="amber"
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
            color="red"
          />
        </div>

        <div className="mt-16 text-center">
          <Link href="/dashboard">
            <Button size="lg" className="bg-[#ff3b3b] hover:bg-[#ff3b3b]/90">
              View Live Dashboard
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}

function ArchitectureSection({
  title,
  description,
  components,
  color,
}: {
  title: string
  description: string
  components: string[]
  color: "red" | "amber" | "cyan"
}) {
  const borderColors = {
    red: "border-[#ff3b3b]/50",
    amber: "border-[#ffb703]/50",
    cyan: "border-[#00f5ff]/50",
  }

  const bgColors = {
    red: "bg-[#ff3b3b]/5",
    amber: "bg-[#ffb703]/5",
    cyan: "bg-[#00f5ff]/5",
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <Card className={`border ${borderColors[color]} ${bgColors[color]} p-8 backdrop-blur-sm`}>
        <h2 className="mb-3 text-3xl font-bold">{title}</h2>
        <p className="mb-6 text-gray-400">{description}</p>
        <ul className="grid gap-3 md:grid-cols-2">
          {components.map((component) => (
            <li key={component} className="flex items-center gap-3 text-gray-300">
              <div className="h-2 w-2 flex-shrink-0 rounded-full bg-current" />
              <span>{component}</span>
            </li>
          ))}
        </ul>
      </Card>
    </motion.div>
  )
}
