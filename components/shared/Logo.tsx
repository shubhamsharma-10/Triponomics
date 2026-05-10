import { TrendingUp } from "lucide-react"
import { cn } from "@/lib/utils"

interface LogoProps {
  variant?: "dark" | "white"
  className?: string
}

export function Logo({ variant = "dark", className }: LogoProps) {
  const isWhite = variant === "white"

  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <div
        className={cn(
          "w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
          isWhite ? "bg-parrot" : "bg-forest"
        )}
      >
        <TrendingUp
          size={16}
          className={isWhite ? "text-forest" : "text-parrot"}
          strokeWidth={2.5}
        />
      </div>
      <span
        className={cn(
          "text-sm font-bold font-display uppercase tracking-[0.12em]",
          isWhite ? "text-white" : "text-forest"
        )}
      >
        Triponomics
      </span>
    </div>
  )
}
