import type { Metadata } from "next"
import { AuthCard } from "@/components/auth/AuthCard"
import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm"

export const metadata: Metadata = { title: "Reset password — Triponomics" }

export default function ForgotPasswordPage() {
  return (
    <AuthCard>
      <div className="mb-6">
        <h2 className="text-2xl font-bold font-display text-forest mb-1">
          Reset password
        </h2>
        <p className="text-sm text-sage-mid">
          Enter your work email and we'll send a reset link.
        </p>
      </div>

      <ForgotPasswordForm />
    </AuthCard>
  )
}
