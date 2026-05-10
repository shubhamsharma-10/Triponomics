"use client"

import { useRouter } from "next/navigation"
import { useAuthStore } from "@/store/authStore"
import { MOCK_USERS } from "@/lib/mock/auth.mock"
import type { MockUser } from "@/types/auth"

export function useAuth() {
  const { user, setUser, clearUser } = useAuthStore()
  const router = useRouter()

  const login = (email: string, password: string): boolean => {
    const match = MOCK_USERS.find(
      (u) => u.email === email && u.password === password
    )
    if (!match) return false
    setUser(match)
    return true
  }

  const register = (
    name: string,
    company: string,
    email: string,
    password: string
  ): { success: boolean; error?: string } => {
    const exists = MOCK_USERS.find((u) => u.email === email)
    if (exists) {
      return { success: false, error: "An account with this email already exists." }
    }

    const newUser: MockUser = {
      id: `u${Date.now()}`,
      name,
      email,
      password,
      role: "Travel Manager",
      avatar: null,
      company,
    }
    MOCK_USERS.push(newUser)
    setUser(newUser)
    return { success: true }
  }

  const logout = () => {
    clearUser()
    router.push("/login")
  }

  return { user, login, register, logout, isAuthenticated: !!user }
}
