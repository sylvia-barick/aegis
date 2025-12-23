"use client";

import GlobeFeatureDemo from "@/components/ui/globe-feature-demo";

export default function GlobeFeaturePage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Globe Feature Section</h1>
          <p className="text-muted-foreground">
            Interactive 3D globe component with feature section layout
          </p>
        </div>
        <GlobeFeatureDemo />
      </div>
    </div>
  );
}