"use client";

import { GridPatternDemo, GridPatternLinearGradient, GridPatternDashed } from "@/components/ui/grid-pattern-demo";

export default function GridPatternPage() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="container mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Grid Pattern Components</h1>
          <p className="text-muted-foreground">
            Various grid pattern backgrounds for modern UI designs
          </p>
        </div>
        
        <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold mb-4">Radial Gradient with Squares</h2>
            <GridPatternDemo />
          </div>
          
          <div>
            <h2 className="text-2xl font-semibold mb-4">Linear Gradient</h2>
            <GridPatternLinearGradient />
          </div>
          
          <div className="md:col-span-2">
            <h2 className="text-2xl font-semibold mb-4">Dashed Grid</h2>
            <GridPatternDashed />
          </div>
        </div>
      </div>
    </div>
  );
}