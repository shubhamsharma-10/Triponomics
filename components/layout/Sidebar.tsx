"use client"

import { useState } from "react"
import { TrendingUp } from "lucide-react"
import { Logo } from "@/components/shared/Logo"
import { SidebarItem } from "./SidebarItem"
import { SidebarSection } from "./SidebarSection"
import { NAV_ITEMS } from "@/lib/utils/constants"
import { cn } from "@/lib/utils/cn"

const BOTTOM_IDS = new Set(["reports", "settings"])

export function Sidebar() {
  const [isExpanded, setIsExpanded] = useState(false)

  const mainNav   = NAV_ITEMS.filter((item) => !BOTTOM_IDS.has(item.id))
  const bottomNav = NAV_ITEMS.filter((item) =>  BOTTOM_IDS.has(item.id))

  return (
    <aside
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
      className={cn(
        "fixed left-0 top-0 bottom-0 flex flex-col bg-sage border-r border-sage-border z-40",
        "overflow-hidden transition-[width] duration-200 ease-in-out shadow-[2px_0_12px_rgba(31,72,66,0.08)]",
        isExpanded ? "w-64" : "w-16"
      )}
    >
      {/* Logo */}
      <div className="h-16 flex items-center border-b border-sage-border shrink-0 px-4">
        {isExpanded ? (
          <Logo variant="dark" />
        ) : (
          <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-forest mx-auto">
            <TrendingUp size={16} className="text-parrot" strokeWidth={2.5} />
          </div>
        )}
      </div>

      {/* Main nav */}
      <nav className="flex-1 overflow-y-auto px-2 py-4 space-y-0.5">
        {mainNav.map((item) =>
          item.items ? (
            <SidebarSection
              key={item.id}
              label={item.label}
              icon={item.icon}
              items={item.items as { id: string; label: string; href: string; icon: typeof item.icon }[]}
              isExpanded={isExpanded}
            />
          ) : (
            <SidebarItem
              key={item.id}
              label={item.label}
              href={item.href!}
              icon={item.icon}
              isExpanded={isExpanded}
            />
          )
        )}
      </nav>

      {/* Bottom nav: Reports & Settings */}
      <div className="px-2 pb-4">
        <div className="border-t border-sage-border mb-2" />
        <div className="space-y-0.5">
          {bottomNav.map((item) => (
            <SidebarItem
              key={item.id}
              label={item.label}
              href={item.href!}
              icon={item.icon}
              isExpanded={isExpanded}
            />
          ))}
        </div>
      </div>
    </aside>
  )
}
