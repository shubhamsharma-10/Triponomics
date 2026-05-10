import { ChevronRight } from "lucide-react"
import type { ReactNode } from "react"

interface PageHeaderProps {
  title:       string
  breadcrumb?: string[]
  action?:     ReactNode
}

export function PageHeader({ title, breadcrumb, action }: PageHeaderProps) {
  return (
    <div className="flex items-start justify-between">
      <div>
        {breadcrumb && breadcrumb.length > 0 && (
          <div className="flex items-center gap-1 mb-1.5">
            {breadcrumb.map((crumb, i) => (
              <div key={crumb} className="flex items-center gap-1">
                {i > 0 && <ChevronRight size={12} className="text-sage-muted" />}
                <span
                  className={
                    i === breadcrumb.length - 1
                      ? "text-xs text-sage-mid"
                      : "text-xs text-sage-muted"
                  }
                >
                  {crumb}
                </span>
              </div>
            ))}
          </div>
        )}
        <h1 className="text-2xl font-bold font-display text-forest">{title}</h1>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}
