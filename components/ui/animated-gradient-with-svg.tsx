"use client";

import React, { useMemo, useRef, RefObject, useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { useDimensions } from "@/components/hooks/use-debounced-dimensions";

interface AnimatedGradientProps {
  colors: string[];
  speed?: number;
  blur?: "light" | "medium" | "heavy";
}

const AnimatedGradient: React.FC<AnimatedGradientProps> = ({
  colors,
  speed = 5,
  blur = "light",
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const dimensions = useDimensions(containerRef as RefObject<HTMLElement>);
  const [isClient, setIsClient] = useState(false);
  
  // Ensure we only render random values on the client
  useEffect(() => {
    setIsClient(true);
  }, []);
  
  const circleSize = useMemo(
    () => Math.max(dimensions.width, dimensions.height),
    [dimensions.width, dimensions.height]
  );

  // Generate stable random values only on client
  const stableRandomValues = useMemo(() => {
    if (!isClient) {
      // Return fixed values for SSR
      return colors.map((_, index) => ({
        top: 25,
        left: 25,
        tx1: 0.1,
        ty1: 0.1,
        tx2: -0.1,
        ty2: -0.1,
        tx3: 0.2,
        ty3: -0.2,
        tx4: -0.2,
        ty4: 0.2,
        sizeMultiplier: 1,
      }));
    }
    
    // Generate random values only on client
    return colors.map((_, index) => ({
      top: Math.random() * 50,
      left: Math.random() * 50,
      tx1: Math.random() - 0.5,
      ty1: Math.random() - 0.5,
      tx2: Math.random() - 0.5,
      ty2: Math.random() - 0.5,
      tx3: Math.random() - 0.5,
      ty3: Math.random() - 0.5,
      tx4: Math.random() - 0.5,
      ty4: Math.random() - 0.5,
      sizeMultiplier: 0.5 + Math.random(),
    }));
  }, [colors, isClient]);

  const blurClass =
    blur === "light"
      ? "blur-2xl"
      : blur === "medium"
      ? "blur-3xl"
      : "blur-[100px]";

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden">
      <div className={cn(`absolute inset-0`, blurClass)}>
        {colors.map((color, index) => {
          const values = stableRandomValues[index];
          return (
            <svg
              key={index}
              className="absolute animate-background-gradient"
              style={{
                top: `${values.top}%`,
                left: `${values.left}%`,
                "--background-gradient-speed": `${1 / speed}s`,
                "--tx-1": values.tx1,
                "--ty-1": values.ty1,
                "--tx-2": values.tx2,
                "--ty-2": values.ty2,
                "--tx-3": values.tx3,
                "--ty-3": values.ty3,
                "--tx-4": values.tx4,
                "--ty-4": values.ty4,
              } as React.CSSProperties}
              width={circleSize * values.sizeMultiplier}
              height={circleSize * values.sizeMultiplier}
              viewBox="0 0 100 100"
            >
              <circle
                cx="50"
                cy="50"
                r="50"
                fill={color}
                className="opacity-30 dark:opacity-[0.15]"
              />
            </svg>
          );
        })}
      </div>
    </div>
  );
};

export { AnimatedGradient };