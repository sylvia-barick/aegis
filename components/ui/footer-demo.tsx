"use client"

import { Footer } from "@/components/ui/modern-animated-footer"
import { FooterUnderlineLinks } from "@/components/ui/underline-demo"
import {
  Twitter,
  Linkedin,
  Github,
  Mail,
  Shield,
} from "lucide-react"

export default function FooterDemo() {
  const socialLinks = [
    {
      icon: <Twitter className="w-6 h-6" />,
      href: "https://twitter.com/aegisprotocol",
      label: "Twitter",
    },
    {
      icon: <Linkedin className="w-6 h-6" />,
      href: "https://linkedin.com/company/aegis-protocol",
      label: "LinkedIn",
    },
    {
      icon: <Github className="w-6 h-6" />,
      href: "https://github.com/aegis-protocol",
      label: "GitHub",
    },
    {
      icon: <Mail className="w-6 h-6" />,
      href: "mailto:contact@aegisprotocol.org",
      label: "Email",
    },
  ]

  const navLinks = [
    { label: "Architecture", href: "#architecture" },
    { label: "Dashboard", href: "#dashboard" },
    { label: "Security", href: "#security" },
    { label: "Documentation", href: "/docs" },
    { label: "Whitepaper", href: "/whitepaper" },
    { label: "API", href: "/api" },
  ]

  return (
    <Footer
      brandName="AEGIS"
      brandDescription="Autonomous AI + blockchain protocol for transparent disaster relief. Detecting disasters, verifying victims, and disbursing emergency funds in under 5 minutes."
      socialLinks={socialLinks}
      navLinks={navLinks}
      creatorName="Aegis Protocol Team"
      creatorUrl="https://aegisprotocol.org"
      brandIcon={
        <Shield className="w-8 sm:w-10 md:w-14 h-8 sm:h-10 md:h-14 text-background drop-shadow-lg" />
      }
    />
  )
}