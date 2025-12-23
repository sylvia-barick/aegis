import { Hero } from "@/components/ui/hero-with-mockup-enhanced"

export function AegisHeroDemo() {
  return (
    <main className="min-h-screen flex flex-col bg-[#f3f1ea] px-10">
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
        mockupImage={{
          src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1274&h=1043&fit=crop&crop=center",
          alt: "Aegis Protocol Dashboard Interface",
          width: 1274,
          height: 1043
        }}
      />
    </main>
  )
}

export function NotionStyleHeroDemo() {
  return (
    <main className="min-h-screen flex flex-col bg-[#f3f1ea] px-10">
      <Hero
        eyebrow="INTRODUCING NOTION CALENDAR"
        title={
          <>
            <div className="whitespace-nowrap">
              <span className="font-serif font-normal">Your schedule, </span>
              <span className="font-serif font-normal italic">seamlessly </span>
              <span className="font-serif font-normal">connected</span>
            </div>
            <div className="font-serif font-normal">to your workspace</div>
          </>
        }
        subtitle="Notion Calendar brings your tasks, notes, and schedule together"
        ctaText="Download now"
        ctaLink="/"
        mockupImage={{
          src: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=1274&h=1043&fit=crop&crop=center",
          alt: "Notion Calendar Interface",
          width: 1274,
          height: 1043
        }}
      />
    </main>
  )
}