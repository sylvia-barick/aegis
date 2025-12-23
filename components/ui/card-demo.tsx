import { Card } from "@/components/ui/card"

const cardContent = {
  title: "NEUBRUTALISM CARD",
  description: "Bold, vibrant design with thick borders and strong shadows that pop off the page!"
}

export function DefaultCardDemo() {
  return (
    <Card {...cardContent} className="max-w-[400px]">
      <div className="mt-4 p-3 bg-black text-yellow-300 rounded font-bold text-sm">
        ⚡ YELLOW POWER
      </div>
    </Card>
  )
}

export function DotsCardDemo() {
  return (
    <Card variant="dots" {...cardContent} className="max-w-[400px]">
      <div className="mt-4 p-3 bg-black text-pink-300 rounded font-bold text-sm">
        💖 PINK VIBES
      </div>
    </Card>
  )
}

export function GradientCardDemo() {
  return (
    <Card variant="gradient" {...cardContent} className="max-w-[400px]">
      <div className="mt-4 p-3 bg-black text-purple-300 rounded font-bold text-sm">
        🌈 GRADIENT MAGIC
      </div>
    </Card>
  )
}

export function PlusCardDemo() {
  return (
    <Card variant="plus" {...cardContent} className="max-w-[400px]">
      <div className="mt-4 p-3 bg-black text-green-300 rounded font-bold text-sm">
        ✨ GREEN ENERGY
      </div>
    </Card>
  )
}

export function NeubrutalismCardDemo() {
  return (
    <Card variant="neubrutalism" {...cardContent} className="max-w-[400px]">
      <div className="mt-4 p-3 bg-black text-orange-300 rounded font-bold text-sm">
        🔥 ORANGE BLAST
      </div>
    </Card>
  )
}

export function InnerCardDemo() {
  return (
    <Card variant="inner" {...cardContent} className="max-w-[400px]">
      <div className="mt-4 p-3 bg-black text-cyan-300 rounded font-bold text-sm">
        🌊 CYAN WAVE
      </div>
    </Card>
  )
}

export function LiftedCardDemo() {
  return (
    <Card variant="lifted" {...cardContent} className="max-w-[400px]">
      <div className="mt-4 p-3 bg-black text-red-300 rounded font-bold text-sm">
        🚀 RED ROCKET
      </div>
    </Card>
  )
}

export function CornersCardDemo() {
  return (
    <Card variant="corners" {...cardContent} className="max-w-[400px]">
      <div className="mt-4 p-3 bg-black text-indigo-300 rounded font-bold text-sm">
        💜 INDIGO DREAM
      </div>
    </Card>
  )
}