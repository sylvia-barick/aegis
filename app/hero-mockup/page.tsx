"use client";

import { AegisHeroDemo, NotionStyleHeroDemo } from "@/components/ui/aegis-hero-demo";

export default function HeroMockupPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="space-y-16">
        <div>
          <div className="p-8 text-center bg-white">
            <h2 className="text-2xl font-semibold mb-4">Aegis Protocol Hero</h2>
            <p className="text-muted-foreground">
              Hero section customized for Aegis Protocol with disaster response messaging
            </p>
          </div>
          <AegisHeroDemo />
        </div>
        
        <div>
          <div className="p-8 text-center bg-white">
            <h2 className="text-2xl font-semibold mb-4">Notion Style Hero</h2>
            <p className="text-muted-foreground">
              Original Notion Calendar style hero for reference
            </p>
          </div>
          <NotionStyleHeroDemo />
        </div>
      </div>
    </div>
  );
}