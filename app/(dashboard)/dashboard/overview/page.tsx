"use client"

import { PageHeader } from "@/components/layout/PageHeader"
import { useAuth } from "@/hooks/useAuth"

export default function OverviewPage() {
  const { user } = useAuth()

  return (
    <div className="flex flex-col gap-6 p-6">
      <PageHeader
        title="Executive Overview"
        breadcrumb={["Dashboard", "Executive Overview"]}
      />

      <div className="rounded-2xl bg-white border border-sage-border p-10 text-center max-w-md shadow-card">
        <div className="w-14 h-14 rounded-2xl bg-forest flex items-center justify-center mx-auto mb-5">
          <span className="text-xl font-bold font-display text-white">
            {user?.name?.charAt(0) ?? "T"}
          </span>
        </div>
        <h2 className="text-xl font-bold font-display text-forest mb-1.5">
          Welcome back, {user?.name?.split(" ")[0]}!
        </h2>
        <p className="text-sm text-sage-mid mb-1">
          {user?.role} · {user?.company}
        </p>
        <p className="text-xs text-sage-muted">
          Dashboard content coming soon.
        </p>
      </div>
    </div>
  )
}
