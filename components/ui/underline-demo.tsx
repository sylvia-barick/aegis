'use client'

import Link from "next/link"
import { CenterUnderline, ComesInGoesOutUnderline, GoesOutComesInUnderline } from "@/components/ui/underline-animation"

function UnderlineDemo() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-white py-16">
      <div className="flex flex-col md:flex-row font-sans items-start text-black h-full uppercase space-y-8 md:space-y-0 md:space-x-12 text-sm sm:text-xl md:text-2xl lg:text-3xl">
        <div className="font-bold">Connect</div>
        <ul className="flex flex-col space-y-3 h-full">
          <Link href="https://github.com/aegis-protocol">
            <CenterUnderline label="GITHUB" />
          </Link>
          <Link href="https://twitter.com/aegisprotocol">
            <ComesInGoesOutUnderline label="TWITTER" direction="right" />
          </Link>
          <Link href="https://linkedin.com/company/aegis-protocol">
            <ComesInGoesOutUnderline label="LINKEDIN" direction="left" />
          </Link>
          <div className="pt-8">
            <ul className="flex flex-col space-y-3 h-full">
              <Link href="mailto:contact@aegisprotocol.org">
                <GoesOutComesInUnderline
                  label="CONTACT@AEGISPROTOCOL.ORG"
                  direction="left"
                />
              </Link>
              <Link href="mailto:support@aegisprotocol.org">
                <GoesOutComesInUnderline
                  label="SUPPORT@AEGISPROTOCOL.ORG"
                  direction="right"
                />
              </Link>
            </ul>
          </div>
        </ul>
      </div>
    </div>
  )
}

// Alternative version for navigation links
function NavUnderlineDemo() {
  return (
    <div className="flex space-x-8 text-black">
      <Link href="#architecture">
        <CenterUnderline label="Architecture" className="text-lg font-medium" />
      </Link>
      <Link href="#dashboard">
        <ComesInGoesOutUnderline label="Dashboard" direction="left" className="text-lg font-medium" />
      </Link>
      <Link href="#security">
        <GoesOutComesInUnderline label="Security" direction="right" className="text-lg font-medium" />
      </Link>
    </div>
  )
}

// Simple version for footer links
function FooterUnderlineLinks() {
  const links = [
    { label: "Documentation", href: "/docs" },
    { label: "Whitepaper", href: "/whitepaper" },
    { label: "API", href: "/api" },
    { label: "Support", href: "/support" },
  ]

  return (
    <div className="flex flex-wrap gap-6 text-gray-600">
      {links.map((link, index) => (
        <Link key={link.href} href={link.href}>
          <CenterUnderline 
            label={link.label} 
            className="text-sm hover:text-black transition-colors"
            transition={{ duration: 0.2 }}
          />
        </Link>
      ))}
    </div>
  )
}

export { UnderlineDemo, NavUnderlineDemo, FooterUnderlineLinks }