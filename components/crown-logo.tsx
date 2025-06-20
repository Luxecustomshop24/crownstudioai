import { Crown, Sparkles } from "lucide-react"

interface CrownLogoProps {
  size?: "sm" | "md" | "lg" | "xl"
  showText?: boolean
  className?: string
  variant?: "default" | "minimal" | "premium"
}

export function CrownLogo({ size = "md", showText = true, className = "", variant = "default" }: CrownLogoProps) {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-16 h-16",
    xl: "w-20 h-20",
  }

  const textSizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl",
    xl: "text-3xl",
  }

  const iconSizes = {
    sm: "w-4 h-4",
    md: "w-6 h-6",
    lg: "w-8 h-8",
    xl: "w-10 h-10",
  }

  // Ensure we have valid size
  const validSize = size in sizeClasses ? size : "md"

  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      <div className={`${sizeClasses[validSize]} relative flex items-center justify-center`}>
        {variant === "premium" && (
          <div className="relative">
            <div
              className={`${sizeClasses[validSize]} bg-gradient-to-br from-yellow-300 via-yellow-400 to-yellow-600 rounded-2xl border-2 border-yellow-200 shadow-2xl shadow-yellow-500/50 flex items-center justify-center relative overflow-hidden`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/30 to-transparent" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.3),transparent_50%)]" />
              <Crown className={`${iconSizes[validSize]} text-amber-900 relative z-10 drop-shadow-lg`} />
              <Sparkles className="absolute -top-1 -right-1 w-3 h-3 text-yellow-200 animate-pulse" />
              <Sparkles className="absolute -bottom-1 -left-1 w-2 h-2 text-yellow-300 animate-pulse delay-1000" />
            </div>
            <div
              className={`absolute inset-0 ${sizeClasses[validSize]} bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-2xl blur-lg opacity-30 -z-10`}
            />
          </div>
        )}

        {variant === "minimal" && (
          <div
            className={`${sizeClasses[validSize]} bg-gradient-to-br from-yellow-500 to-amber-600 rounded-xl flex items-center justify-center`}
          >
            <Crown className={`${iconSizes[validSize]} text-white`} />
          </div>
        )}

        {variant === "default" && (
          <div
            className={`${sizeClasses[validSize]} bg-gradient-to-br from-yellow-400 via-yellow-500 to-yellow-600 rounded-xl border-2 border-yellow-300 shadow-lg shadow-yellow-500/25 flex items-center justify-center relative`}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/20 to-transparent rounded-xl" />
            <Crown className={`${iconSizes[validSize]} text-amber-900 relative z-10`} />
            <div className="absolute inset-0 rounded-xl border border-yellow-200/50" />
          </div>
        )}
      </div>

      {showText && (
        <div className="flex flex-row items-center">
          <span
            className={`${textSizes[validSize]} font-black bg-gradient-to-r from-yellow-300 via-yellow-400 to-amber-500 bg-clip-text text-transparent leading-tight tracking-wide drop-shadow-lg`}
          >
            CROWN STUDIO AI
          </span>
        </div>
      )}
    </div>
  )
}
