"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const TABS = [
  { label: "Sign in", href: "/login" },
  { label: "Sign up", href: "/register" },
] as const

export function AuthTabNav() {
  const pathname = usePathname()

  return (
    <div className="flex w-full rounded-xl p-1 mb-6 bg-sage">
      {TABS.map(({ label, href }) => {
        const isActive = pathname === href
        return (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex-1 text-center text-sm font-medium py-2 rounded-lg transition-all duration-150",
              isActive
                ? "bg-white text-forest shadow-sm"
                : "text-sage-mid hover:text-forest"
            )}
          >
            {label}
          </Link>
        )
      })}
    </div>
  )
}
