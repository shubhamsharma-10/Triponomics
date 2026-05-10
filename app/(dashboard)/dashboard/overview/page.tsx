"use client"

import { useAuth } from "@/hooks/useAuth"

export default function OverviewPage() {
  const { user, logout } = useAuth()

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 p-8 bg-sage">
      <div className="rounded-2xl bg-white p-10 text-center max-w-md w-full shadow-auth">
        <div className="w-14 h-14 rounded-2xl bg-forest flex items-center justify-center mx-auto mb-5">
          <span className="text-xl font-bold font-display text-white">
            {user?.name?.charAt(0) ?? "T"}
          </span>
        </div>
        <h1 className="text-2xl font-bold font-display text-forest mb-2">
          Welcome, {user?.name?.split(" ")[0]}!
        </h1>
        <p className="text-sm text-sage-mid mb-1">
          {user?.role} · {user?.company}
        </p>
        <p className="text-xs text-sage-muted mb-8">{user?.email}</p>
        <p className="text-sm text-sage-mid mb-6">
          Dashboard is being built. Auth is working correctly.
        </p>
        <button
          onClick={logout}
          className="text-sm font-medium px-5 py-2.5 rounded-xl bg-sage text-forest hover:bg-sage-elevated transition-colors"
        >
          Sign out
        </button>
      </div>
    </div>
  )
}
