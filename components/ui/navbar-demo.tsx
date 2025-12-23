import { Home, Globe, BarChart3, Shield, Github } from 'lucide-react'
import { NavBar } from "@/components/ui/tubelight-navbar"

export function NavBarDemo() {
  const navItems = [
    { name: 'Home', url: '#home', icon: Home },
    { name: 'Architecture', url: '#architecture', icon: BarChart3 },
    { name: 'Dashboard', url: '#dashboard', icon: Globe },
    { name: 'Security', url: '#security', icon: Shield },
    { name: 'GitHub', url: 'https://github.com/aegis-protocol', icon: Github }
  ]

  return <NavBar items={navItems} />
}