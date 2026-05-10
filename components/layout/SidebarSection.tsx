"use client"

import { useState, useEffect } from "react"
import { ChevronDown } from "lucide-react"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { SidebarItem } from "./SidebarItem"
import type { LucideIcon } from "lucide-react"

interface SubItem {
  id:    string
  label: string
  href:  string
}

interface SidebarSectionProps {
  label:      string
  icon:       LucideIcon
  items:      SubItem[]
  isExpanded: boolean
}

export function SidebarSection({ label, icon: Icon, items, isExpanded }: SidebarSectionProps) {
  const pathname   = usePathname()
  const isAnyActive = items.some((item) => pathname.startsWith(item.href))
  const [isOpen, setIsOpen] = useState(isAnyActive)

  // Auto-open when navigating into this section
  useEffect(() => {
    if (isAnyActive) setIsOpen(true)
  }, [isAnyActive])

  if (!isExpanded) {
    return (
      <div
        title={label}
        className={cn(
          "flex justify-center items-center h-10 w-full rounded-xl",
          isAnyActive && "bg-forest/10"
        )}
      >
        <Icon
          size={16}
          strokeWidth={1.75}
          className={isAnyActive ? "text-forest" : "text-sage-mid"}
        />
      </div>
    )
  }

  return (
    <div>
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        className={cn(
          "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors",
          isAnyActive ? "text-forest font-medium" : "text-sage-mid hover:bg-sage-border"
        )}
      >
        <Icon
          size={16}
          strokeWidth={1.75}
          className={cn("shrink-0", isAnyActive ? "text-forest" : "text-sage-mid")}
        />
        <span className="flex-1 text-left truncate">{label}</span>
        <ChevronDown
          size={14}
          className={cn(
            "shrink-0 text-sage-muted transition-transform duration-200",
            isOpen && "rotate-180"
          )}
        />
      </button>

      {isOpen && (
        <div className="mt-0.5 space-y-0.5">
          {items.map((item) => (
            <SidebarItem
              key={item.id}
              label={item.label}
              href={item.href}
              variant="sub"
              isExpanded={isExpanded}
            />
          ))}
        </div>
      )}
    </div>
  )
}
