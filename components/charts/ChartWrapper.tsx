"use client"

import { cn } from "@/lib/utils/cn"

interface ChartWrapperProps {
  title:     string
  subtitle?: string
  className?: string
  children:  React.ReactNode
}

export function ChartWrapper({ title, subtitle, className, children }: ChartWrapperProps) {
  return (
    <div className={cn(
      "bg-white rounded-2xl border border-sage-border shadow-card p-6 flex flex-col gap-4",
      className
    )}>
      <div>
        <h3 className="text-sm font-semibold text-forest font-body">{title}</h3>
        {subtitle && (
          <p className="text-xs text-sage-mid mt-0.5">{subtitle}</p>
        )}
      </div>
      <div className="flex-1">{children}</div>
    </div>
  )
}
