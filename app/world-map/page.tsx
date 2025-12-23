"use client";

import MapDemo from "@/components/ui/map-demo";
import AegisMapHero from "@/components/ui/aegis-map-hero";

export default function WorldMapPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">World Map Components</h1>
          <p className="text-muted-foreground">
            Interactive world maps with animated connection paths
          </p>
        </div>
        
        <div className="space-y-16">
          <div>
            <h2 className="text-2xl font-semibold mb-4">Aegis Protocol Hero Map</h2>
            <AegisMapHero />
          </div>
          
          <div>
            <h2 className="text-2xl font-semibold mb-4">Generic Network Map</h2>
            <MapDemo />
          </div>
        </div>
      </div>
    </div>
  );
}