import { MarqueeAnimation } from "@/components/ui/marquee-effect"

interface AdvancedMarqueeProps {
  items: string[]
  direction?: "left" | "right"
  speed?: number
  className?: string
}

function AdvancedMarquee({ 
  items, 
  direction = "left", 
  speed = -1.5, 
  className = "" 
}: AdvancedMarqueeProps) {
  return (
    <div className="py-4">
      {items.map((item, index) => (
        <MarqueeAnimation
          key={index}
          direction={index % 2 === 0 ? direction : direction === "left" ? "right" : "left"}
          baseVelocity={speed}
          className={`py-4 text-xl md:text-3xl font-medium tracking-wide ${
            index % 2 === 0 
              ? "bg-black text-white" 
              : "bg-gray-100 text-black border-y border-gray-200"
          } ${className}`}
        >
          {item}
        </MarqueeAnimation>
      ))}
    </div>
  )
}

// Pre-configured marquee for disaster relief stats
function DisasterStatsMarquee() {
  const stats = [
    "92% FRAUD DETECTION ACCURACY",
    "3.2 MINUTE AVERAGE DISBURSEMENT",
    "100% ON-CHAIN TRACEABILITY",
    "GLOBAL DISASTER MONITORING 24/7"
  ]

  return (
    <AdvancedMarquee 
      items={stats}
      direction="left"
      speed={-1}
      className="font-bold"
    />
  )
}

export { AdvancedMarquee, DisasterStatsMarquee }