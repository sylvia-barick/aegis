"use client";

import { ArchitecturePipeline } from "@/components/ui/architecture-pipeline";

export default function ArchitecturePipelinePage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Architecture Pipeline</h1>
          <p className="text-muted-foreground">
            Protocol-grade system architecture visualization showing the autonomous disaster response pipeline
          </p>
        </div>
        <ArchitecturePipeline />
      </div>
    </div>
  );
}