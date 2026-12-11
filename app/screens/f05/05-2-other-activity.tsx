"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { CtaButton, MaskIcon, RoundButton, ScreenTitle, TextField } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { RISK_LABEL, duration, eur, type RiskLevel } from "@/lib/price"
import { sessionPrice, setSession, useClock, useStore } from "@/lib/session-store"
import { useFrom } from "@/lib/use-from"
import { RiskPicker } from "./_other"
import { href } from "../types"
import { BackButton } from "../trail"

/**
 * Sports people do in Portugal that aren't one of the five main tiles, A to Z, each with the risk
 * level that prices it. Surfing is a main activity, so picking it sets that instead. Kitesurfing
 * isn't covered yet (12.3), so it sits last.
 */
const SPORTS: { name: string; risk?: RiskLevel; icon: string; surfing?: boolean; notCovered?: boolean }[] = [
  { name: "Adapted canoeing", risk: "medium", icon: "wheelchair" },
  { name: "Basketball", risk: "medium", icon: "basket" },
  { name: "Beach volleyball", risk: "low", icon: "volley" },
  { name: "Bodyboarding", risk: "medium", icon: "bodyboard" },
  { name: "Climbing", risk: "high", icon: "mountain" },
  { name: "CrossFit", risk: "medium", icon: "kettlebell" },
  { name: "Golf", risk: "low", icon: "golf" },
  { name: "Gym and fitness", risk: "low", icon: "dumbbell" },
  { name: "Kayaking", risk: "medium", icon: "kayak" },
  { name: "Mountain biking", risk: "high", icon: "bike" },
  { name: "Padel", risk: "medium", icon: "racket" },
  { name: "Rugby", risk: "high", icon: "rugby" },
  { name: "Skateboarding", risk: "high", icon: "skate" },
  { name: "Skiing and snowboarding", risk: "high", icon: "snow" },
  { name: "Stand up paddle", risk: "low", icon: "sup" },
  { name: "Surfing", risk: "high", icon: "wave", surfing: true },
  { name: "Swimming", risk: "low", icon: "swim" },
  { name: "Tennis", risk: "low", icon: "tennis" },
  { name: "Trail running", risk: "medium", icon: "run" },
  { name: "Yoga and pilates", risk: "low", icon: "yoga" },
  { name: "Kitesurfing", icon: "wind", notCovered: true },
]

/**
 * 05.2 Other activity · Figma 254:2657 — search, then pick from the list. A sport that isn't listed
 * can be added by name, then its risk level; only then is there a price and a way on.
 * Opened from 01.2 (?from=01-2) it returns to the simulator; from 05.1 it goes on to the quote.
 */
export default function OtherActivity() {
  const router = useRouter()
  const from = useFrom()
  const done = href(from ?? "05-4")
  const { session } = useStore()
  const now = useClock()
  const [q, setQ] = React.useState("")
  const [custom, setCustom] = React.useState<string | null>(null)
  const [risk, setRisk] = React.useState<RiskLevel | null>(null)

  const query = q.trim().toLowerCase()
  const list = SPORTS.filter((s) => !query || s.name.toLowerCase().includes(query))
  const exact = SPORTS.some((s) => s.name.toLowerCase() === query)
  const price = custom && risk ? sessionPrice({ ...session, activity: "other", otherName: custom, otherRisk: risk, gear: false }, now) : null

  const pick = (s: (typeof SPORTS)[number]) => {
    if (s.notCovered) return router.push(href("12-3"))
    if (s.surfing) setSession({ activity: "surfing", gear: false })
    else setSession({ activity: "other", otherName: s.name, otherRisk: s.risk!, gear: false })
    router.push(done)
  }

  return (
    <PhoneScreen
      left={<BackButton fallback={href(from ?? "05-1")} />}
      title="Other activity"
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
      footer={
        custom ? (
          <CtaButton
            disabled={!risk}
            price={price ? eur(price.total) : undefined}
            onClick={() => {
              setSession({ activity: "other", otherName: custom, otherRisk: risk, gear: false })
              router.push(done)
            }}
          >
            {from ? "Use this activity" : "See quote"}
          </CtaButton>
        ) : undefined
      }
    >
      <ScreenTitle>What are you doing?</ScreenTitle>
      {custom ? (
        <>
          <div className="flex items-center justify-between gap-3 rounded-[20px] bg-surface-card px-[18px] py-3.5">
            <span className="flex flex-col leading-[1.32]">
              <span className="text-[13px] font-medium text-text-secondary">Your activity</span>
              <span className="text-[17px] leading-[1.2] font-semibold">{custom}</span>
            </span>
            <button
              type="button"
              onClick={() => {
                setCustom(null)
                setRisk(null)
              }}
              className="min-h-11 px-2 text-[13px] font-semibold text-text-primary underline underline-offset-2"
            >
              Change
            </button>
          </div>
          <RiskPicker risk={risk} onRisk={setRisk} />
          {price && (
            <p aria-live="polite" className="text-[13px] leading-[1.32] font-medium text-text-secondary">
              {custom}, {duration(session.durationMin)}, {RISK_LABEL[risk!].toLowerCase()}. Estimate {eur(price.total)}
            </p>
          )}
        </>
      ) : (
        <>
          <TextField
            label="Search"
            type="search"
            autoComplete="off"
            placeholder="e.g. padel, climbing"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <div className="flex flex-col rounded-[28px] bg-surface-card px-4 py-1.5">
            {list.map((s) => (
              <button
                key={s.name}
                type="button"
                onClick={() => pick(s)}
                className="flex min-h-14 w-full items-center gap-3 border-b border-border-subtle py-3 text-left last:border-b-0"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface-muted text-text-primary">
                  <MaskIcon src={`/icons/f05/${s.icon}.svg`} width={20} height={20} box={20} />
                </span>
                <span className="flex flex-1 flex-col gap-0.5 leading-[1.32]">
                  <span className="text-[15px] font-semibold text-text-primary">{s.name}</span>
                  <span className="text-[13px] text-text-secondary">{s.notCovered ? "Not covered yet" : RISK_LABEL[s.risk!]}</span>
                </span>
                {s.notCovered ? (
                  <span className="text-[17px] leading-[1.32] font-medium text-text-secondary">×</span>
                ) : (
                  <MaskIcon src="/icons/f05/chevron.svg" width={18} height={18} box={18} className="text-text-primary" />
                )}
              </button>
            ))}
            {query.length >= 2 && !exact && (
              <button
                type="button"
                onClick={() => setCustom(q.trim())}
                className="flex min-h-14 w-full items-center gap-3 border-t border-border-subtle py-3 text-left first:border-t-0"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface-muted text-[20px] font-semibold text-text-primary">
                  +
                </span>
                <span className="flex flex-1 flex-col gap-0.5 leading-[1.32]">
                  <span className="text-[15px] font-semibold text-text-primary">Use “{q.trim()}”</span>
                  <span className="text-[13px] text-text-secondary">Not on the list? Tell us how risky it is.</span>
                </span>
              </button>
            )}
          </div>
        </>
      )}
    </PhoneScreen>
  )
}
