import * as React from "react"
import { cn } from "cn"

/**
 * Risk pill ("Medium risk: contact, knee and ankle"). Medium and high carry a "!" marker; low risk is
 * information, not a warning, so it gets a neutral "i".
 */
function RiskBanner({ className, children, tone = "alert", ...props }: React.ComponentProps<"div"> & { tone?: "alert" | "info" }) {
  return (
    <div
      className={cn("inline-flex items-center gap-2 rounded-full bg-surface-warning py-1.5 pr-4 pl-1.5 type-label text-text-primary", className)}
      {...props}
    >
      <span aria-hidden className="flex size-6 items-center justify-center rounded-full bg-surface-brand font-serif text-xs font-bold text-white italic">
        {tone === "info" ? "i" : "!"}
      </span>
      {children}
    </div>
  )
}

export { RiskBanner }
