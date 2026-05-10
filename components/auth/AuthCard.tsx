import type { ReactNode } from "react"
import { Logo } from "@/components/shared/Logo"
import { cn } from "@/lib/utils"

interface AuthCardProps {
  children: ReactNode
  className?: string
}

export function AuthCard({ children, className }: AuthCardProps) {
  return (
    <div
      className={cn(
        "w-full max-w-md rounded-2xl bg-white p-8 shadow-auth",
        className
      )}
    >
      {/* Logo visible on mobile — brand panel is hidden below lg breakpoint */}
      <div className="flex lg:hidden justify-center mb-6">
        <Logo variant="dark" />
      </div>
      {children}
    </div>
  )
}
