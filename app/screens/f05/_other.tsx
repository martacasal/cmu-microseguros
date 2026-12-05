"use client"

import * as React from "react"
import { cn } from "cn"
import { RISK_LABEL, RISK_LEVEL_FACTOR, type RiskLevel } from "@/lib/price"

const RISKS: { level: RiskLevel; examples: string }[] = [
  { level: "low", examples: "e.g. walking, yoga, golf" },
  { level: "medium", examples: "e.g. basketball, tennis, padel" },
  { level: "high", examples: "e.g. climbing, MTB downhill, rugby" },
]

/** Risk level for an activity we don't list: Low / Medium / High, with examples. */
export function RiskPicker({
  risk,
  onRisk,
  className,
}: {
  risk: RiskLevel | null
  onRisk: (v: RiskLevel) => void
  className?: string
}) {
  return (
    <div role="radiogroup" aria-label="Risk level" className={cn("flex flex-col gap-2", className)}>
      <p className="text-[13px] font-medium text-text-secondary">How risky is it?</p>
      {RISKS.map((r) => (
        <button
          key={r.level}
          type="button"
          role="radio"
          aria-checked={risk === r.level}
          onClick={() => onRisk(r.level)}
          className={cn(
            "flex min-h-14 w-full items-center justify-between gap-3 rounded-[20px] px-[18px] py-3 text-left outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/40",
            risk === r.level ? "bg-surface-brand text-text-inverse" : "bg-surface-card text-text-primary hover:bg-surface-subtle"
          )}
        >
          <span className="flex flex-col gap-0.5 leading-[1.32]">
            <span className="text-[15px] font-semibold">{RISK_LABEL[r.level]}</span>
            <span className={cn("text-[12px] font-medium", risk === r.level ? "text-text-inverse-muted" : "text-text-secondary")}>
              {r.examples}
            </span>
          </span>
          <span className={cn("text-[13px] font-semibold", risk === r.level ? "text-text-inverse-muted" : "text-text-secondary")}>
            ×{RISK_LEVEL_FACTOR[r.level]}
          </span>
        </button>
      ))}
    </div>
  )
}

/** True once "Other" has a name and a risk level. */
export const otherReady = (name: string, risk: RiskLevel | null) => name.trim().length >= 2 && risk != null
