"use client"

import * as React from "react"
import { cn } from "cn"
import { TextField } from "@/components/pulse"
import { RISK_LABEL, RISK_LEVEL_FACTOR, type RiskLevel } from "@/lib/price"

const RISKS: { level: RiskLevel; examples: string }[] = [
  { level: "low", examples: "e.g. walking, yoga, golf" },
  { level: "medium", examples: "e.g. basketball, tennis, padel" },
  { level: "high", examples: "e.g. climbing, MTB downhill, rugby" },
]

/**
 * "+ Other" (01.2 and 05.2): first the activity's name, then its risk level. The price and the
 * continue button only appear once both are set.
 */
export function OtherActivityFields({
  name,
  risk,
  onName,
  onRisk,
  className,
}: {
  name: string
  risk: RiskLevel | null
  onName: (v: string) => void
  onRisk: (v: RiskLevel) => void
  className?: string
}) {
  const named = name.trim().length >= 2
  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <TextField
        label="Activity name"
        placeholder="e.g. basketball, climbing"
        autoComplete="off"
        value={name}
        onChange={(e) => onName(e.target.value)}
        helper={named ? undefined : "Type the activity to continue."}
      />
      {named && (
        <div role="radiogroup" aria-label="Risk level" className="flex flex-col gap-2">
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
      )}
    </div>
  )
}

/** True once "Other" has a name and a risk level. */
export const otherReady = (name: string, risk: RiskLevel | null) => name.trim().length >= 2 && risk != null
