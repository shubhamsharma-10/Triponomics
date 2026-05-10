"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import Link from "next/link"
import { CheckCircle2, Loader2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const forgotSchema = z.object({
  email: z.email("Please enter a valid email address"),
})

type ForgotFormData = z.infer<typeof forgotSchema>

export function ForgotPasswordForm() {
  const [submitted, setSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotFormData>({ resolver: zodResolver(forgotSchema) })

  const onSubmit = async (_data: ForgotFormData) => {
    await new Promise<void>((resolve) => setTimeout(resolve, 800))
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="text-center py-4">
        <div className="w-12 h-12 rounded-full bg-sage-elevated flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 size={24} className="text-forest" />
        </div>
        <h3 className="text-base font-semibold font-display text-forest mb-1">
          Check your inbox
        </h3>
        <p className="text-sm text-sage-mid mb-6">
          We've sent a password reset link to your email address.
        </p>
        <Link href="/login" className="text-sm font-medium text-forest hover:underline">
          Back to sign in
        </Link>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div>
        <Label htmlFor="forgot-email">Work email</Label>
        <Input
          id="forgot-email"
          type="email"
          placeholder="you@company.com"
          autoComplete="email"
          aria-invalid={!!errors.email}
          {...register("email")}
        />
        {errors.email && (
          <p className="mt-1.5 text-xs text-danger">{errors.email.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="flex w-full h-11 items-center justify-center gap-2 rounded-xl bg-forest text-sm font-medium text-white transition-opacity disabled:opacity-60"
      >
        {isSubmitting && <Loader2 size={16} className="animate-spin" />}
        Send reset link
      </button>

      <div className="text-center">
        <Link href="/login" className="text-sm text-sage-mid hover:text-forest transition-colors">
          Back to sign in
        </Link>
      </div>
    </form>
  )
}
