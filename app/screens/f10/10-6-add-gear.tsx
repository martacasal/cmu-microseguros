"use client"

import * as React from "react"
import { CtaButton, GearIcon, type GearName, RoundButton, ScreenTitle, TextField } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { cn } from "cn"
import { href } from "../types"
import { HeaderTitle } from "./_parts"
import { BackButton } from "../trail"

const TYPES = ["Bike", "Surfboard", "GPS watch", "Wheelchair", "Other"] as const
const ICON: Record<(typeof TYPES)[number], GearName> = {
  Bike: "bike",
  Surfboard: "surfboard",
  "GPS watch": "gps-watch",
  Wheelchair: "wheelchair",
  Other: "other",
}

/** 10.6 Add gear · Figma 254:3386 */
export default function AddGear() {
  const [type, setType] = React.useState<(typeof TYPES)[number]>("Bike")
  return (
    <PhoneScreen
      left={<BackButton fallback={href("10-5")} />}
      title={<HeaderTitle>New gear</HeaderTitle>}
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
     
      footer={
        <CtaButton href={href("10-5")} className="justify-center text-center">
          Save gear
        </CtaButton>
      }
    >
      <ScreenTitle>New gear</ScreenTitle>
      <div className="flex flex-wrap gap-1.5">
        {TYPES.map((t) => {
          const selected = type === t
          return (
            <button
              key={t}
              type="button"
              aria-pressed={selected}
              onClick={() => setType(t)}
              className={cn(
                "flex h-[84px] w-[110px] flex-col justify-between rounded-[20px] px-3.5 py-3 text-left text-[14px] leading-[1.32] font-semibold transition-colors",
                selected ? "bg-surface-brand text-text-inverse" : "bg-surface-card text-text-primary hover:bg-surface-subtle"
              )}
            >
              <GearIcon name={ICON[t]} className="size-[22px]" />
              {t}
            </button>
          )
        })}
      </div>
      <TextField label="Name" placeholder="e.g. Road bike" />
      <TextField label="Declared value" placeholder="€" inputMode="decimal" />
      <button
        type="button"
        className="flex h-20 shrink-0 items-center justify-center rounded-[28px] bg-surface-muted transition-opacity hover:opacity-90"
      >
        <span className="rounded-full bg-surface-card px-3.5 py-2 text-[13px] leading-[1.32] font-medium text-text-secondary">
          + invoice and photos (optional)
        </span>
      </button>
    </PhoneScreen>
  )
}
