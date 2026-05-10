"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { MockUser } from "@/types/auth"

interface AuthStore {
  user: MockUser | null
  setUser: (user: MockUser) => void
  clearUser: () => void
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      setUser: (user) => set({ user }),
      clearUser: () => set({ user: null }),
    }),
    { name: "triponomics-auth" }
  )
)
