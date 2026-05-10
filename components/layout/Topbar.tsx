"use client"

import { useRef, useState, useEffect } from "react"
import { Bell, Search, LogOut, ChevronDown } from "lucide-react"
import { useAuth } from "@/hooks/useAuth"
import { cn } from "@/lib/utils"

function getInitials(name: string) {
  return name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()
}

export function Topbar() {
  const { user, logout } = useAuth()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    function handle(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("mousedown", handle)
    return () => document.removeEventListener("mousedown", handle)
  }, [open])

  return (
    <header className="fixed top-0 left-16 right-0 h-16 bg-white border-b border-sage-border z-30 flex items-center px-6 gap-4">

      {/* Search */}
      <div className="flex-1 max-w-sm">
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-sage-muted pointer-events-none" />
          <input
            type="text"
            placeholder="Search..."
            className="w-full h-9 pl-9 pr-4 rounded-xl bg-sage border border-sage-border text-sm text-forest placeholder:text-sage-muted focus:outline-none focus:border-forest focus:ring-2 focus:ring-forest/10 transition-colors"
          />
        </div>
      </div>

      <div className="ml-auto flex items-center gap-2">

        {/* Notifications */}
        <button
          type="button"
          aria-label="Notifications"
          className="relative w-9 h-9 rounded-xl flex items-center justify-center hover:bg-sage-elevated transition-colors"
        >
          <Bell size={17} className="text-sage-mid" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-danger border-2 border-white" />
        </button>

        {/* User button + dropdown */}
        {user && (
          <div className="relative" ref={ref}>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="flex items-center gap-2.5 pl-1.5 pr-2 py-1 rounded-xl hover:bg-sage-elevated transition-colors"
            >
              <div className="w-8 h-8 rounded-xl bg-forest flex items-center justify-center shrink-0">
                <span className="text-[11px] font-bold font-display text-white leading-none">
                  {getInitials(user.name)}
                </span>
              </div>
              <div className="hidden sm:block text-left">
                <div className="text-sm font-semibold text-forest leading-snug">{user.name}</div>
                <div className="text-xs text-sage-mid leading-snug">{user.role}</div>
              </div>
              <ChevronDown
                size={14}
                className={cn(
                  "hidden sm:block text-sage-muted transition-transform duration-150",
                  open && "rotate-180"
                )}
              />
            </button>

            {open && (
              <div className="absolute right-0 top-full mt-2 w-52 rounded-xl bg-white border border-sage-border shadow-card py-1.5 z-50">
                <div className="px-3.5 py-2.5 border-b border-sage-border">
                  <div className="text-sm font-medium text-forest">{user.name}</div>
                  <div className="text-xs text-sage-mid mt-0.5">{user.email}</div>
                </div>
                <button
                  type="button"
                  onClick={() => { setOpen(false); logout() }}
                  className="w-full flex items-center gap-2.5 px-3.5 py-2.5 text-sm text-danger hover:bg-danger-subtle transition-colors"
                >
                  <LogOut size={15} />
                  Sign out
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  )
}
