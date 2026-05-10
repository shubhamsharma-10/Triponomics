import Link from "next/link"
import type { Metadata } from "next"
import { AuthCard } from "@/components/auth/AuthCard"
import { AuthTabNav } from "@/components/auth/AuthTabNav"
import { GoogleButton } from "@/components/auth/GoogleButton"
import { RegisterForm } from "@/components/auth/RegisterForm"

export const metadata: Metadata = { title: "Create account — Triponomics" }

export default function RegisterPage() {
  return (
    <AuthCard>
      <div className="mb-6">
        <h2 className="text-2xl font-bold font-display text-forest mb-1">
          Create account
        </h2>
        <p className="text-sm text-sage-mid">
          Start your Triponomics workspace today
        </p>
      </div>

      <AuthTabNav />

      <GoogleButton className="mb-4" />

      <Divider />

      <RegisterForm />

      <p className="mt-5 text-center text-sm text-sage-mid">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-forest hover:underline">
          Sign in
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
