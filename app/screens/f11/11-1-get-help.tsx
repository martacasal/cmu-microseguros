"use client"

import * as React from "react"
import { CtaButton, PulseLogo, RoundButton, SecondaryButton, TextButton, ScreenTitle } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { useHomeId } from "@/lib/session-store"
import { href } from "../types"
import { TimerRing, useSessionNumbers } from "../f08/_parts"


/** Fictional PULSE 24h assistance line (format +351 2XX XXX XXX). */
const LINE_24H = { label: "+351 220 247 247", tel: "+351220247247" }

const SHEET =
  "absolute inset-x-0 bottom-0 z-20 flex flex-col items-center gap-3 rounded-t-[32px] bg-surface-page px-[30px] pt-3 pb-[30px] md:inset-x-auto md:bottom-8 md:left-1/2 md:w-[calc(100%-4rem)] md:max-w-[560px] md:-translate-x-1/2 md:rounded-[32px] md:px-8 md:pb-8 md:shadow-xl"

/**
 * 11.1 Get help · Figma 254:3425 — SOS sheet over the live session.
 * Call 112 always asks for a quick confirmation and then dials tel:112; the 24h line shows a
 * simulated call screen first and then dials a fictional number. Neither goes to the chat.
 */
export default function GetHelp() {
  const n = useSessionNumbers()
  const home = useHomeId()
  const [step, setStep] = React.useState<"menu" | "112" | "24h">("menu")

  return (
    <PhoneScreen header={false} logo={false} contentClassName="pt-0">
      {/* screen behind the sheet: the session, if one is on (same top row as 08.1) */}
      <div className="mt-[30px] grid h-14 shrink-0 grid-cols-[1fr_auto_1fr] items-center gap-3 md:mt-8">
        <span className="inline-flex justify-self-start items-center gap-2 rounded-[20px] bg-surface-card px-3.5 py-[9px] text-[14px] leading-[1.32] font-semibold">
          <span className="size-2.5 rounded-full bg-status-covered" />
          {n.active ? "Covered" : "Not covered"}
        </span>
        <PulseLogo className="h-3.5 text-indigo-500" />
        <RoundButton variant="sos" aria-label="SOS" onClick={() => setStep("menu")} className="justify-self-end">
          SOS
        </RoundButton>
      </div>
      {n.active && <TimerRing size={200} stroke={16} progress={n.progress} time={n.time} caption="left" timeSize={44} />}

      <div aria-hidden className="absolute inset-0 z-10 bg-surface-inverse/50" />

      {step === "menu" && (
        <div role="dialog" aria-label="Get help" className={SHEET}>
          <span className="h-[5px] w-10 rounded-[3px] bg-border-subtle" />
          <div className="w-full">
            <ScreenTitle size={32}>Get help</ScreenTitle>
          </div>
          <p className="w-full text-[15px] leading-[1.32] text-text-secondary">
            {n.active ? "Your cover stays on." : "112 works whether you're covered or not."}
          </p>
          <CtaButton variant="danger" className="text-center" onClick={() => setStep("112")}>
            Call 112 for an emergency
          </CtaButton>
          <p className="w-full text-[12px] leading-[1.32] font-medium text-text-secondary">
            Serious injury or immediate danger. Works without mobile data.
          </p>
          <SecondaryButton onClick={() => setStep("24h")}>Call the 24h line</SecondaryButton>
          <SecondaryButton href={href("11-2")}>Chat with the assistant</SecondaryButton>
          <CtaButton variant="end" className="text-center" href={href(home)}>
            Close
          </CtaButton>
        </div>
      )}

      {step === "112" && (
        <div role="alertdialog" aria-label="Call 112 now?" className={SHEET}>
          <span className="h-[5px] w-10 rounded-[3px] bg-border-subtle" />
          <div className="w-full">
            <ScreenTitle size={32}>Call 112 now?</ScreenTitle>
          </div>
          <p className="w-full text-[15px] leading-[1.32] text-text-secondary">
            You&apos;ll be connected to the European emergency number. Say where you are and what happened.
          </p>
          <CtaButton variant="danger" href="tel:112" className="text-center">
            Call 112
          </CtaButton>
          <TextButton onClick={() => setStep("menu")}>Cancel</TextButton>
        </div>
      )}

      {step === "24h" && (
        <div role="dialog" aria-label="Calling the 24h line" className={SHEET}>
          <span className="h-[5px] w-10 rounded-[3px] bg-border-subtle" />
          <span className="flex size-20 items-center justify-center rounded-full bg-surface-info text-[13px] font-bold text-surface-brand">
            24h
          </span>
          <p className="font-title text-[28px] leading-[1.04] font-bold tracking-[-0.005em] text-balance">PULSE assistance line</p>
          <p className="text-[15px] leading-[1.32] text-text-secondary tabular-nums">{LINE_24H.label}</p>
          <p className="w-full text-center text-[13px] leading-[1.32] text-text-secondary">
            A person from our team answers, day and night. Current wait: about 2 min.
          </p>
          <CtaButton href={`tel:${LINE_24H.tel}`} className="text-center">
            Call now
          </CtaButton>
          <TextButton onClick={() => setStep("menu")}>Cancel</TextButton>
        </div>
      )}
    </PhoneScreen>
  )
}
