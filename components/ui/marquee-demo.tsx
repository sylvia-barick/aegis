import { MarqueeAnimation } from "@/components/ui/marquee-effect"

function MarqueeEffectDemo() {
  return (
    <div className="flex flex-col gap-0 py-8 bg-[#f3f1ea]">
      <MarqueeAnimation
        direction="left"
        baseVelocity={-1.5}
        className="bg-black text-white py-6 text-2xl md:text-4xl font-light tracking-wider"
      >
        AUTONOMOUS DISASTER RELIEF PROTOCOL
      </MarqueeAnimation>
      <MarqueeAnimation
        direction="right"
        baseVelocity={-1.5}
        className="bg-[#f3f1ea] text-black py-6 text-2xl md:text-4xl font-light tracking-wider border-y border-gray-300"
      >
        AI + BLOCKCHAIN + TRANSPARENCY
      </MarqueeAnimation>
      <MarqueeAnimation
        direction="left"
        baseVelocity={-1.5}
        className="bg-black text-white py-6 text-2xl md:text-4xl font-light tracking-wider"
      >
        EMERGENCY FUNDS IN UNDER 5 MINUTES
      </MarqueeAnimation>
    </div>
  )
}

export { MarqueeEffectDemo }