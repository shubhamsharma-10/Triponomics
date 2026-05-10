import Link from "next/link"
import type { Metadata } from "next"
import { AuthCard } from "@/components/auth/AuthCard"
import { AuthTabNav } from "@/components/auth/AuthTabNav"
import { GoogleButton } from "@/components/auth/GoogleButton"
import { LoginForm } from "@/components/auth/LoginForm"

export const metadata: Metadata = { title: "Sign in — Triponomics" }

export default function LoginPage() {
  return (
    <AuthCard>
      <div className="mb-6">
        <h2 className="text-2xl font-bold font-display text-forest mb-1">
          Welcome back
        </h2>
        <p className="text-sm text-sage-mid">
          Sign in to your Triponomics workspace
        </p>
      </div>

      <AuthTabNav />

      <GoogleButton className="mb-5" />

      <Divider />

      <LoginForm />

      <p className="mt-5 text-center text-sm text-sage-mid">
        Don't have an account?{" "}
        <Link href="/register" className="font-medium text-forest hover:underline">
          Create one
        </Link>
      </p>
    </AuthCard>
  )
}

function Divider() {
  return (
    <div className="relative flex items-center gap-3 mb-5">
      <div className="flex-1 h-px bg-sage-border" />
      <span className="text-xs shrink-0 text-sage-muted">or continue with email</span>
      <div className="flex-1 h-px bg-sage-border" />
    </div>
  )
}
