"use client"

import { Crown } from "lucide-react"

interface LuxeLogoProps {
  size?: "sm" | "md" | "lg"
  showText?: boolean
  className?: string
}

export function LuxeLogo({ size = "md", showText = true, className = "" }: LuxeLogoProps) {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-16 h-16",
  }

  const textSizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl",
  }

  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      <div
        className={`${sizeClasses[size]} bg-gradient-to-br from-yellow-400 via-yellow-500 to-yellow-600 rounded-xl border-2 border-yellow-300 shadow-lg shadow-yellow-500/25 flex items-center justify-center relative`}
      >
        {/* Crest Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/20 to-transparent rounded-xl" />

        {/* Lion Silhouette (simplified) */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-6 h-6 bg-gradient-to-br from-amber-800 to-amber-900 rounded-full relative">
            <div className="absolute -top-1 -left-1 w-2 h-2 bg-amber-800 rounded-full" />
            <div className="absolute -top-1 -right-1 w-2 h-2 bg-amber-800 rounded-full" />
          </div>
        </div>

        {/* Crown */}
        <Crown
          className={`${size === "sm" ? "w-4 h-4" : size === "md" ? "w-6 h-6" : "w-8 h-8"} text-amber-900 relative z-10`}
        />

        {/* Gold border accent */}
        <div className="absolute inset-0 rounded-xl border border-yellow-200/50" />
      </div>

      {showText && (
        <div className="flex flex-col">
          <span
            className={`${textSizes[size]} font-bold bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 bg-clip-text text-transparent`}
          >
            Luxe Custom
          </span>
          <span className={`${size === "sm" ? "text-xs" : "text-sm"} font-medium text-gray-400 -mt-1`}>Services</span>
        </div>
      )}
    </div>
  )
}
