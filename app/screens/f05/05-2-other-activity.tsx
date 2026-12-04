"use client"

import * as React from "react"
import Link from "next/link"
import { CtaButton, MaskIcon, RoundButton, ScreenTitle } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { duration, eur, type RiskLevel } from "@/lib/price"
import { sessionPrice, setSession, useClock, useStore } from "@/lib/session-store"
import { OtherActivityFields, otherReady } from "./_other"
import { href } from "../types"

/** Quick picks: fill the name and risk in one tap. Kitesurfing isn't covered yet (12.3). */
const SPORTS: { name: string; risk?: RiskLevel; label: string; icon: string; surfing?: boolean; notCovered?: boolean }[] = [
  { name: "Basketball", risk: "medium", label: "Medium risk", icon: "basket" },
  { name: "Beach volleyball", risk: "low", label: "Low risk", icon: "volley" },
  { name: "Surfing", label: "High risk", icon: "wave", surfing: true },
  { name: "Climbing", risk: "high", label: "High risk", icon: "mountain" },
  { name: "Kitesurfing", label: "Not covered yet", icon: "wind", notCovered: true },
]

/** 05.2 Other activity · Figma 254:2657 — name, then risk level; the price shows once both are set. */
export default function OtherActivity() {
  const { session } = useStore()
  const now = useClock()
  const name = session.activity === "other" ? session.otherName : ""
  const risk = session.activity === "other" ? session.otherRisk : null
  const ready = otherReady(name, risk)
  const q = sessionPrice({ ...session, activity: "other", otherName: name, otherRisk: risk, gear: false }, now)
  const query = name.trim().toLowerCase()
  const list = SPORTS.filter((s) => !query || s.name.toLowerCase().includes(query))

  return (
    <PhoneScreen
      left={<RoundButton icon="back" href={href("05-1")} aria-label="Back" />}
      title="Other activity"
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
      footer={
        <CtaButton href={ready ? href("05-4") : undefined} disabled={!ready} price={ready ? eur(q.total) : undefined}>
          See quote
        </CtaButton>
      }
    >
      <ScreenTitle muted="are you doing?">Which sport</ScreenTitle>
      <OtherActivityFields
        name={name}
        risk={risk}
        onName={(otherName) => setSession({ activity: "other", otherName, otherRisk: null, gear: false })}
        onRisk={(otherRisk) => setSession({ activity: "other", otherRisk, gear: false })}
      />
      {ready && (
        <p aria-live="polite" className="text-[13px] leading-[1.32] font-medium text-text-secondary">
          {name.trim()} · {duration(session.durationMin)} · estimate {eur(q.total)}
        </p>
      )}
      {list.length > 0 && !ready && (
        <div className="flex flex-col rounded-[28px] bg-surface-card px-4 py-1.5">
          {list.map((s) => {
            const body = (
              <>
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface-muted text-text-primary">
                  <MaskIcon src={`/icons/f05/${s.icon}.svg`} width={20} height={20} box={20} />
                </span>
                <span className="flex flex-1 flex-col gap-0.5 leading-[1.32]">
                  <span className="text-[15px] font-semibold text-text-primary">{s.name}</span>
                  <span className="text-[13px] text-text-secondary">{s.label}</span>
                </span>
                {s.notCovered ? (
                  <span className="text-[18px] leading-[1.32] font-medium text-text-secondary">×</span>
                ) : (
                  <MaskIcon src="/icons/f05/chevron.svg" width={18} height={18} box={18} className="text-text-primary" />
                )}
              </>
            )
            const cls = "flex min-h-14 w-full items-center gap-3 border-b border-border-subtle py-3 text-left last:border-b-0"
            if (s.notCovered)
              return (
                <Link key={s.name} href={href("12-3")} className={cls}>
                  {body}
                </Link>
              )
            if (s.surfing)
              return (
                <Link key={s.name} href={href("05-1")} onClick={() => setSession({ activity: "surfing", gear: false })} className={cls}>
                  {body}
                </Link>
              )
            return (
              <button
                key={s.name}
                type="button"
                onClick={() => setSession({ activity: "other", otherName: s.name, otherRisk: s.risk!, gear: false })}
                className={cls}
              >
                {body}
              </button>
            )
          })}
        </div>
      )}
    </PhoneScreen>
  )
}
