# Hero with Mockup Integration

## ✅ Successfully Integrated!

The Hero component with mockup functionality has been successfully integrated into your Next.js project with shadcn/ui and Tailwind CSS v4.

## 📁 Files Created/Modified

- `components/ui/hero-with-mockup-enhanced.tsx` - Main hero component with mockup support
- `components/ui/aegis-hero-demo.tsx` - Demo components for Aegis Protocol and Notion styles
- `app/hero-mockup/page.tsx` - Standalone demo page
- Updated `components/ui/mockup.tsx` - Enhanced mockup component with new styling
- Updated `app/page.tsx` - Replaced map hero with new mockup hero
- Updated `app/globals.css` - Added appear animations and delay classes

## 🚀 View the Component

- **Homepage Integration**: http://localhost:3000 (new hero section)
- **Standalone Demo**: http://localhost:3000/hero-mockup

## 🎨 Component Features

### Hero Component
- **Flexible Title Support**: Accepts React nodes for complex typography
- **Eyebrow Text**: Small uppercase text above the title
- **Subtitle Support**: Secondary description text
- **CTA Button**: Customizable call-to-action with link
- **Mockup Integration**: Built-in support for product screenshots
- **Smooth Animations**: Staggered entrance animations with CSS keyframes

### Mockup System
- **Responsive Design**: Adapts to different screen sizes
- **Frame Variants**: Small and large padding options
- **Type Variants**: Mobile and responsive layouts
- **Enhanced Styling**: Updated with accent colors and proper borders

## 🔧 Usage Examples

### Basic Hero
```tsx
import { Hero } from "@/components/ui/hero-with-mockup-enhanced"

<Hero
  eyebrow="INTRODUCING YOUR PRODUCT"
  title="Your Amazing Product"
  subtitle="Description of what your product does"
  ctaText="Get Started"
  ctaLink="/signup"
/>
```

### Hero with Complex Title
```tsx
<Hero
  title={
    <>
      <div className="whitespace-nowrap">
        <span className="font-serif font-normal">Your schedule, </span>
        <span className="font-serif font-normal italic">seamlessly </span>
        <span className="font-serif font-normal">connected</span>
      </div>
      <div className="font-serif font-normal">to your workspace</div>
    </>
  }
  // ... other props
/>
```

### Hero with Mockup
```tsx
<Hero
  title="Your Product"
  subtitle="Amazing features"
  ctaText="Try Now"
  ctaLink="/demo"
  mockupImage={{
    src: "https://example.com/screenshot.png",
    alt: "Product Screenshot",
    width: 1274,
    height: 1043
  }}
/>
```

## 🎯 Component Props

### Hero Props
- `title` (React.ReactNode): Main heading content
- `subtitle` (string, optional): Secondary description text
- `eyebrow` (string, optional): Small text above title
- `ctaText` (string, optional): Call-to-action button text
- `ctaLink` (string, optional): CTA button destination URL
- `mockupImage` (object, optional): Product screenshot configuration
  - `src`: Image URL
  - `alt`: Alt text for accessibility
  - `width`: Image width
  - `height`: Image height
- `className` (string, optional): Additional CSS classes

### Mockup Props
- `type`: "mobile" | "responsive" (default: "responsive")
- `className`: Additional CSS classes

### MockupFrame Props
- `size`: "small" | "large" (default: "small")
- `className`: Additional CSS classes

## 🎨 Styling System

### Background Colors
- **Default Background**: `bg-[#f3f1ea]` (warm off-white)
- **Text Color**: `text-[#000000]` (pure black)
- **CTA Background**: `bg-[#000000]` with hover state

### Typography
- **Eyebrow**: 19px, uppercase, wide letter-spacing
- **Title**: 64px, 83px line-height, serif font
- **Subtitle**: 28px, light weight, 133% line-height
- **CTA**: 19px, medium weight

### Animations
```css
@keyframes appear {
  0% { opacity: 0; transform: translateY(20px); }
  100% { opacity: 1; transform: translateY(0); }
}

.animate-appear { animation: appear 0.6s cubic-bezier(0.2, 0.85, 0.45, 1) forwards; }
.delay-100 { animation-delay: 100ms; }
.delay-300 { animation-delay: 300ms; }
.delay-500 { animation-delay: 500ms; }
.delay-700 { animation-delay: 700ms; }
```

## 📱 Responsive Behavior

### Desktop
- **Title**: 64px font size with generous padding
- **Subtitle**: 28px with proper line height
- **Layout**: Centered content with max-width constraints

### Mobile
- **Responsive Padding**: Adjusts from lg:px-[314px] to px-4
- **Font Scaling**: Maintains readability on smaller screens
- **Mockup**: Scales appropriately within container

## 🔧 Customization Options

### Color Scheme
```tsx
// Custom background
<Hero className="bg-blue-50" />

// Custom text colors (override in CSS)
.custom-hero h1 { color: #333; }
.custom-hero p { color: #666; }
```

### Typography
```tsx
// Custom fonts (add to title JSX)
<span className="font-mono">Technical</span>
<span className="font-serif italic">elegant</span>
```

### Animation Timing
```css
/* Custom delays */
.delay-200 { animation-delay: 200ms; }
.delay-400 { animation-delay: 400ms; }
.delay-600 { animation-delay: 600ms; }
```

## 🚀 Homepage Integration

The homepage now features the new Hero component with:
- **Aegis Protocol Branding**: Custom eyebrow and title
- **Disaster Response Messaging**: Focused on autonomous AI systems
- **Dashboard CTA**: Links directly to the live demo
- **Professional Mockup**: High-quality dashboard screenshot
- **Smooth Animations**: Staggered entrance effects

### Content Structure
1. **Eyebrow**: "INTRODUCING AEGIS PROTOCOL"
2. **Title**: "Autonomous disaster response, powered by AI and blockchain"
3. **Subtitle**: Clear value proposition
4. **CTA**: "View Live Demo" → `/dashboard`
5. **Mockup**: Dashboard interface screenshot

## 🎨 Design Philosophy

### Notion-Inspired Aesthetics
- **Clean Typography**: Serif fonts for elegance
- **Generous Whitespace**: Breathing room around elements
- **Subtle Animations**: Smooth, purposeful motion
- **Professional Imagery**: High-quality product screenshots

### Technical Excellence
- **Performance Optimized**: Efficient animations and image loading
- **Accessibility**: Proper alt text and semantic HTML
- **Responsive**: Works perfectly on all device sizes
- **Type Safe**: Full TypeScript support with proper interfaces

## 🔗 Integration Complete!

The Hero component now provides a sophisticated, Notion-inspired landing experience that perfectly showcases Aegis Protocol's professional capabilities. The combination of elegant typography, smooth animations, and high-quality mockups creates a premium first impression for visitors.