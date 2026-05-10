import type { ReactNode } from "react"
import { BrandPanel } from "@/components/auth/BrandPanel"

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex">

      {/* Brand panel — hidden below lg */}
      <div className="hidden lg:flex lg:w-[58%] xl:w-3/5 shrink-0 flex-col bg-forest">
        <BrandPanel />
      </div>

      {/* Auth form area */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 lg:p-12 bg-sage dot-grid">
        <div className="w-full max-w-md">
          {children}
        </div>
      </div>

    </div>
  )
}
