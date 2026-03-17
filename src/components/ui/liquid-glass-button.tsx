"use client"

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

// SVG displacement filter — renders once globally
function GlassFilter() {
  return (
    <svg className="hidden" aria-hidden>
      <defs>
        <filter id="container-glass" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.05 0.05" numOctaves="1" seed="1" result="turbulence" />
          <feGaussianBlur in="turbulence" stdDeviation="2" result="blurredNoise" />
          <feDisplacementMap in="SourceGraphic" in2="blurredNoise" scale="70" xChannelSelector="R" yChannelSelector="B" result="displaced" />
          <feGaussianBlur in="displaced" stdDeviation="4" result="finalBlur" />
          <feComposite in="finalBlur" in2="finalBlur" operator="over" />
        </filter>
      </defs>
    </svg>
  )
}

const tintMap: Record<string, string> = {
  // transparent / glass
  glass:   "bg-white/10",
  // brand red
  red:     "bg-[#E40F0A]/80",
  // whatsapp green
  green:   "bg-[#25D366]/85",
  // white (for use on dark sections)
  white:   "bg-white/85",
}

const shadowBase =
  "shadow-[0_0_6px_rgba(0,0,0,0.03),0_2px_6px_rgba(0,0,0,0.08),inset_3px_3px_0.5px_-3px_rgba(0,0,0,0.9),inset_-3px_-3px_0.5px_-3px_rgba(0,0,0,0.85),inset_1px_1px_1px_-0.5px_rgba(0,0,0,0.6),inset_-1px_-1px_1px_-0.5px_rgba(0,0,0,0.6),inset_0_0_6px_6px_rgba(0,0,0,0.12),inset_0_0_2px_2px_rgba(0,0,0,0.06),0_0_12px_rgba(255,255,255,0.15)]"

const liquidbuttonVariants = cva(
  "relative inline-flex items-center justify-center cursor-pointer gap-2 whitespace-nowrap font-semibold transition-all duration-300 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 outline-none hover:scale-[1.03] active:scale-[0.98]",
  {
    variants: {
      size: {
        xs:  "h-8 text-xs px-4 rounded-full",
        sm:  "h-9 text-xs px-5 rounded-full",
        default: "h-10 text-sm px-6 rounded-full",
        lg:  "h-12 text-sm px-8 rounded-full",
        xl:  "h-14 text-base px-10 rounded-full",
        icon: "h-10 w-10 rounded-full",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
)

export interface LiquidButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof liquidbuttonVariants> {
  asChild?: boolean
  color?: "glass" | "red" | "green" | "white"
  textClass?: string
}

export const LiquidButton = React.forwardRef<HTMLButtonElement, LiquidButtonProps>(
  ({ className, size, asChild = false, color = "glass", textClass, children, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    const tint = tintMap[color] ?? tintMap.glass

    return (
      <Comp
        ref={ref}
        className={cn(liquidbuttonVariants({ size, className }))}
        {...props}
      >
        {/* Tinted glass backing layer */}
        <div
          className={cn(
            "absolute inset-0 rounded-full transition-all",
            tint,
            shadowBase
          )}
        />
        {/* Displacement refraction layer */}
        <div
          className="absolute inset-0 rounded-full overflow-hidden -z-10"
          style={{ backdropFilter: 'blur(12px) saturate(180%) url("#container-glass")', WebkitBackdropFilter: 'blur(12px) saturate(180%)' }}
        />
        {/* Inner highlight rim */}
        <div className="absolute inset-0 rounded-full border border-white/30 pointer-events-none" />
        {/* Content */}
        <span className={cn("relative z-10 flex items-center gap-2", textClass)}>
          {children}
        </span>
        <GlassFilter />
      </Comp>
    )
  }
)
LiquidButton.displayName = "LiquidButton"
