"use client";

import { AllCardsDemo } from "@/components/ui/enhanced-card-demo";

export default function EnhancedCardsPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-8">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Enhanced Card Variants</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A comprehensive collection of card variants with unique visual styles, 
            from minimalist designs to bold neubrutalism aesthetics.
          </p>
        </div>
        <AllCardsDemo />
      </div>
    </div>
  );
}