import { HeroWithMockup } from "@/components/ui/hero-with-mockup"
import { Github } from "lucide-react"

export function HeroDemo() {
  return (
    <HeroWithMockup
      title="Disaster relief, executed in minutes — not months."
      description="Aegis Smart Protocol is an autonomous AI + blockchain protocol that detects disasters, verifies victims, and disburses emergency funds transparently in under 5 minutes."
      primaryCta={{
        text: "View Live Architecture",
        href: "/architecture",
      }}
      secondaryCta={{
        text: "Watch System Flow",
        href: "/demo",
        icon: <Github className="mr-2 h-4 w-4" />,
      }}
      mockupImage={{
        alt: "Aegis Smart Protocol Dashboard",
        width: 1248,
        height: 765,
        src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1248&h=765&fit=crop&crop=center"
      }}
    />
  )
}