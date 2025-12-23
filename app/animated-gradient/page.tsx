"use client";

import { AnimatedGradientDemo } from "@/components/ui/animated-gradient-demo";

export default function AnimatedGradientPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Animated Gradient Demo</h1>
          <p className="text-muted-foreground">
            Interactive dashboard cards with animated gradient backgrounds
          </p>
        </div>
        <div className="h-[600px]">
          <AnimatedGradientDemo />
        </div>
      </div>
    </div>
  );
}