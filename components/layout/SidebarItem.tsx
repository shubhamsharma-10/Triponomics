"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import type { LucideIcon } from "lucide-react"

interface SidebarItemProps {
  label:      string
  href:       string
  icon?:      LucideIcon
  variant?:   "default" | "sub"
  isExpanded: boolean
}

export function SidebarItem({ label, href, icon: Icon, variant = "default", isExpanded }: SidebarItemProps) {
  const pathname = usePathname()
  const isActive = pathname === href

  if (variant === "sub") {
    if (!isExpanded) return null
    return (
      <Link
        href={href}
        className={cn(
          "block pl-10 pr-3 py-2 rounded-xl text-sm transition-colors",
          isActive
            ? "text-forest font-semibold bg-sage-elevated"
            : "text-sage-mid hover:text-forest hover:bg-sage-elevated"
        )}
      >
        {label}
      </Link>
    )
  }

  return (
    <Link
      href={href}
      title={!isExpanded ? label : undefined}
      className={cn(
        "flex items-center rounded-xl text-sm transition-colors",
        isExpanded ? "gap-3 px-3 py-2.5 w-full" : "justify-center h-10 w-full",
        isActive ? "bg-forest text-white" : "text-sage-mid hover:bg-sage-border"
      )}
    >
      {Icon && (
        <Icon
          size={16}
          strokeWidth={1.75}
          className={cn("shrink-0", isActive ? "text-white" : "text-sage-mid")}
        />
      )}
      {isExpanded && <span className="truncate">{label}</span>}
    </Link>
  )
}
