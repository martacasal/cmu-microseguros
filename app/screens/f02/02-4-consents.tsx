"use client"

import * as React from "react"
import Link from "next/link"
import { CtaButton, Icon, RoundButton, ScreenTitle } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { setSession } from "@/lib/session-store"
import { href } from "../types"
import { BackButton } from "../trail"

/** The document named in a consent opens in a new tab, so reading it never loses the form. */
function Doc({ children }: { children: React.ReactNode }) {
  return (
    <Link
      href={href("06-4")}
      target="_blank"
      rel="noopener"
      className="font-semibold text-indigo-500 underline underline-offset-2"
    >
      {children}
    </Link>
  )
}

const ITEMS: { id: string; label: React.ReactNode; required: boolean; description?: string }[] = [
  {
    id: "terms",
    label: (
      <>
        I have read and accept the <Doc>Terms and Conditions</Doc>
      </>
    ),
    required: true,
  },
  {
    id: "precontract",
    label: (
      <>
        I received the <Doc>pre-contract information</Doc>
      </>
    ),
    required: true,
  },
  {
    id: "location",
    label: "Location only while I'm covered",
    required: true,
    description: "Used only during your session, to price the place and help you if you get hurt.",
  },
  { id: "news", label: "Tips and news (optional)", required: false },
]

/**
 * One consent: a real checkbox inside a label, so tapping anywhere on the card ticks it, while the
 * document link in the sentence opens the document instead.
 */
function Consent({
  item,
  checked,
  onChange,
}: {
  item: (typeof ITEMS)[number]
  checked: boolean
  onChange: (v: boolean) => void
}) {
  return (
    <label className="flex cursor-pointer items-center gap-3 rounded-[20px] bg-surface-card px-4 py-3.5 transition-colors hover:bg-surface-subtle has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/40">
      <input type="checkbox" className="peer sr-only" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span
        aria-hidden
        className={
          checked
            ? "flex size-[26px] shrink-0 items-center justify-center rounded-full bg-control-on text-white"
            : "flex size-[26px] shrink-0 rounded-full border-2 border-border-subtle"
        }
      >
        {checked && <Icon name="check" box={16} />}
      </span>
      <span className="flex flex-1 flex-col gap-0.5">
        <span className="text-[15px] leading-[1.32] text-text-primary">{item.label}</span>
        {item.description && <span className="text-[13px] leading-[1.32] text-text-secondary">{item.description}</span>}
      </span>
    </label>
  )
}

/** 02.4 Consents · Figma 254:2341 — nothing pre-ticked; the CTA unlocks once every required item is ticked. */
export default function Consents() {
  const [checked, setChecked] = React.useState(ITEMS.map(() => false))
  const ready = ITEMS.every((item, i) => !item.required || checked[i])

  return (
    <PhoneScreen
      title="3 of 3"
      left={<BackButton fallback={href("02-3")} />}
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
     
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
        <Consent
          key={item.id}
          item={item}
          checked={checked[i]}
          onChange={(v) => setChecked((c) => c.map((x, j) => (j === i ? v : x)))}
        />
      ))}
      <p className="text-[12px] leading-[1.32] font-medium text-text-secondary">
        The button unlocks once the first three are ticked. Nothing is pre-ticked.
      </p>
    </PhoneScreen>
  )
}
