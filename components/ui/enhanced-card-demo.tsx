import { EnhancedCard } from "@/components/ui/enhanced-card"

const cardContent = {
  title: "Aegis Protocol",
  description: "Autonomous disaster response system powered by AI and blockchain technology for instant, transparent aid distribution."
}

export function DefaultCardDemo() {
  return (
    <EnhancedCard {...cardContent} className="max-w-[400px] bg-background" />
  )
}

export function DotsCardDemo() {
  return (
    <EnhancedCard variant="dots" {...cardContent} className="max-w-[400px] bg-background" />
  )
}

export function GradientCardDemo() {
  return (
    <EnhancedCard variant="gradient" {...cardContent} className="max-w-[400px] bg-background" />
  )
}

export function PlusCardDemo() {
  return (
    <EnhancedCard variant="plus" {...cardContent} className="max-w-[400px] bg-background" />
  )
}

export function NeubrutalismCardDemo() {
  return (
    <EnhancedCard variant="neubrutalism" {...cardContent} className="max-w-[400px] bg-background" />
  )
}

export function InnerCardDemo() {
  return (
    <EnhancedCard variant="inner" {...cardContent} className="max-w-[400px] bg-background" />
  )
}

export function LiftedCardDemo() {
  return (
    <EnhancedCard variant="lifted" {...cardContent} className="max-w-[400px] bg-background" />
  )
}

export function CornersCardDemo() {
  return (
    <EnhancedCard variant="corners" {...cardContent} className="max-w-[400px] bg-background" />
  )
}

export function AllCardsDemo() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 p-8">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Default</h3>
        <DefaultCardDemo />
      </div>
      
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Dots</h3>
        <DotsCardDemo />
      </div>
      
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Gradient</h3>
        <GradientCardDemo />
      </div>
      
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Plus</h3>
        <PlusCardDemo />
      </div>
      
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Neubrutalism</h3>
        <NeubrutalismCardDemo />
      </div>
      
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Inner</h3>
        <InnerCardDemo />
      </div>
      
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Lifted</h3>
        <LiftedCardDemo />
      </div>
      
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Corners</h3>
        <CornersCardDemo />
      </div>
    </div>
  )
}