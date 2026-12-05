"use client"

import * as React from "react"
import Link from "next/link"
import { CheckRow, CtaButton, RoundButton, ScreenTitle } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { setSession } from "@/lib/session-store"
import { href } from "../types"

const ITEMS: { label: string; required: boolean; read?: string; description?: string }[] = [
  { label: "I have read and accept the Terms and Conditions *", required: true, read: "Read the Terms and Conditions" },
  { label: "I received the pre-contract information *", required: true, read: "Read the pre-contract information" },
  {
    label: "Location only while I'm covered *",
    required: true,
    description: "Used only during your session to confirm where you train.",
  },
  { label: "Tips and news (optional)", required: false },
]

/** 02.4 Consents · Figma 254:2341 — nothing pre-ticked; the CTA unlocks once every required item is ticked. */
export default function Consents() {
  const [checked, setChecked] = React.useState(ITEMS.map(() => false))
  const ready = ITEMS.every((item, i) => !item.required || checked[i])

  return (
    <PhoneScreen
      title="3 of 3"
      left={<RoundButton icon="back" href={href("02-3")} aria-label="Back" />}
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
      contentClassName="gap-2.5"
      footer={
        <CtaButton
          href={ready ? href("06-1") : undefined}
          disabled={!ready}
          onClick={() => setSession({ status: "quoted" })}
          className="text-center"
        >
          Review quote
        </CtaButton>
      }
    >
      <ScreenTitle>Confirm a few things</ScreenTitle>
      {ITEMS.map((item, i) => (
        // One card per item: the checkbox row, and its "Read…" link under the text, aligned with it.
        <div key={item.label} className="flex flex-col overflow-hidden rounded-[20px] bg-surface-card">
          <CheckRow
            label={item.label}
            description={item.description}
            checked={checked[i]}
            onCheckedChange={(v) => setChecked((c) => c.map((x, j) => (j === i ? v : x)))}
            className={item.read ? "rounded-none pb-1" : undefined}
          />
          {item.read && (
            <Link
              href={href("06-4")}
              className="-mt-0.5 mb-1.5 ml-[54px] flex min-h-11 w-fit items-center text-[13px] leading-[1.32] font-semibold text-indigo-500 underline underline-offset-2"
            >
              {item.read}
            </Link>
          )}
        </div>
      ))}
      <p className="text-[12px] leading-[1.32] font-medium text-text-secondary">
        * required. The button unlocks once required items are ticked. Optional is never pre-ticked.
      </p>
    </PhoneScreen>
  )
}
