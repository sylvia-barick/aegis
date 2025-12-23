import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const cardVariants = cva(
  "w-full relative transition-all duration-200 hover:translate-x-[-2px] hover:translate-y-[-2px]",
  {
    variants: {
      variant: {
        default: [
          "border-4 border-black rounded-lg",
          "bg-yellow-300",
          "shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]",
          "hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]",
        ],
        dots: [
          "border-4 border-black rounded-lg",
          "bg-pink-300",
          "shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]",
          "hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]",
        ],
        gradient: [
          "border-4 border-black rounded-lg",
          "bg-gradient-to-br from-purple-300 to-blue-300",
          "shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]",
          "hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]",
        ],
        plus: [
          "border-4 border-black rounded-lg",
          "bg-green-300",
          "shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]",
          "hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]",
        ],
        neubrutalism: [
          "border-4 border-black rounded-lg",
          "bg-orange-300",
          "shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]",
          "hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]",
        ],
        inner: [
          "border-4 border-black rounded-lg",
          "bg-cyan-300",
          "shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]",
          "hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]",
        ],
        lifted: [
          "border-4 border-black rounded-lg",
          "bg-red-300",
          "shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]",
          "hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]",
        ],
        corners: [
          "border-4 border-black rounded-lg",
          "bg-indigo-300",
          "shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]",
          "hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]",
        ],
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {
  title?: string
  description?: string
}

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6", className)} {...props}>
    {props.children}
  </div>
))
CardContent.displayName = "CardContent"

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant, title, description, children, ...props }, ref) => {
    const content = (
      <CardContent>
        {title && (
          <h3 className="text-xl font-black mb-2 text-black uppercase tracking-tight">
            {title}
          </h3>
        )}
        {description && (
          <p className="text-black font-semibold leading-relaxed">{description}</p>
        )}
        {children}
      </CardContent>
    )

    return (
      <div
        ref={ref}
        className={cn(cardVariants({ variant, className }))}
        {...props}
      >
        {content}
      </div>
    )
  }
)

Card.displayName = "Card"

export { Card, Card as EnhancedCard, CardContent, cardVariants }