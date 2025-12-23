"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { 
  DefaultCardDemo,
  DotsCardDemo,
  GradientCardDemo,
  PlusCardDemo,
  NeubrutalismCardDemo,
  InnerCardDemo,
  LiftedCardDemo,
  CornersCardDemo
} from "@/components/ui/card-demo"
import Link from "next/link"

export default function CardsPage() {
  const cardVariants = [
    { name: "Default", component: DefaultCardDemo, color: "yellow" },
    { name: "Dots", component: DotsCardDemo, color: "pink" },
    { name: "Gradient", component: GradientCardDemo, color: "purple" },
    { name: "Plus", component: PlusCardDemo, color: "green" },
    { name: "Neubrutalism", component: NeubrutalismCardDemo, color: "orange" },
    { name: "Inner", component: InnerCardDemo, color: "cyan" },
    { name: "Lifted", component: LiftedCardDemo, color: "red" },
    { name: "Corners", component: CornersCardDemo, color: "indigo" },
  ]

  return (
    <div className="min-h-screen bg-white text-black relative overflow-hidden">
      {/* Neubrutalism Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(45deg, #000 25%, transparent 25%), 
            linear-gradient(-45deg, #000 25%, transparent 25%), 
            linear-gradient(45deg, transparent 75%, #000 75%), 
            linear-gradient(-45deg, transparent 75%, #000 75%)
          `,
          backgroundSize: '20px 20px',
          backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px'
        }} />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-16 relative z-10">
        <Link href="/">
          <Button 
            variant="outline" 
            className="mb-8 border-4 border-black bg-yellow-300 text-black font-black hover:bg-yellow-400 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all duration-200"
          >
            ← BACK TO HOME
          </Button>
        </Link>

        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          className="mb-16 text-center"
        >
          <h1 className="mb-6 text-6xl font-black md:text-8xl uppercase tracking-tighter">
            NEUBRUTALISM
          </h1>
          <h2 className="mb-4 text-3xl font-black md:text-5xl uppercase tracking-tight text-gray-700">
            CARD COMPONENTS
          </h2>
          <p className="max-w-3xl mx-auto text-xl font-bold text-gray-600 uppercase tracking-wide">
            BOLD • VIBRANT • UNAPOLOGETIC DESIGN
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {cardVariants.map((variant, index) => {
            const Component = variant.component
            return (
              <motion.div
                key={variant.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="space-y-4"
              >
                <div className={`p-4 border-4 border-black bg-${variant.color}-200 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rounded-lg`}>
                  <h3 className="text-lg font-black text-black uppercase tracking-tight mb-2">
                    {variant.name} CARD
                  </h3>
                </div>
                <Component />
              </motion.div>
            )
          })}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-16 p-8 border-4 border-black rounded-lg bg-gray-100 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
        >
          <h2 className="text-3xl font-black mb-6 uppercase tracking-tight">USAGE GUIDE</h2>
          <p className="text-black font-bold mb-6 text-lg">
            IMPORT THE CARD COMPONENT AND USE DIFFERENT VARIANTS:
          </p>
          <div className="bg-black p-6 rounded-lg border-4 border-gray-800">
            <pre className="text-green-400 text-sm overflow-x-auto font-mono">
              <code>
{`import { Card } from "@/components/ui/card"

// Default neubrutalism card
<Card title="TITLE" description="Description">
  Content here
</Card>

// Different colored variants
<Card variant="dots" title="TITLE" />      // Pink
<Card variant="gradient" title="TITLE" />  // Purple-Blue
<Card variant="plus" title="TITLE" />      // Green
<Card variant="neubrutalism" title="TITLE" /> // Orange
<Card variant="inner" title="TITLE" />     // Cyan
<Card variant="lifted" title="TITLE" />    // Red
<Card variant="corners" title="TITLE" />   // Indigo`}
              </code>
            </pre>
          </div>
        </motion.div>
      </div>
    </div>
  )
}