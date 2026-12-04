"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { CtaButton, InfoCard, RoundButton, ScreenTitle, TextButton } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { eur } from "@/lib/price"
import { mmss, sessionPrice, startSession, useClock, useStore } from "@/lib/session-store"
import { href } from "../types"

const EXPIRES_IN = 4 * 60

/**
 * 07.2 Waiting for MB WAY · Figma 254:2986 — the request lasts 4:00. The prototype can't hear back
 * from MB WAY, so the person confirms they approved it; at 0:00 the request expires.
 */
export default function WaitingMbWay() {
  const router = useRouter()
  const { session } = useStore()
  const now = useClock()
  const q = sessionPrice(session, now)
  const [left, setLeft] = React.useState(EXPIRES_IN)

  React.useEffect(() => {
    if (left <= 0) return
    const t = setTimeout(() => setLeft((s) => s - 1), 1000)
    return () => clearTimeout(t)
  }, [left])

  const expired = left <= 0
  return (
    <PhoneScreen
      title="Payment"
      left={<span />}
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
      footer={
        expired ? (
          <>
            <CtaButton onClick={() => setLeft(EXPIRES_IN)} className="text-center">
              Try again
            </CtaButton>
            <TextButton href={href("07-1")}>Use another method</TextButton>
          </>
        ) : (
          <>
            <CtaButton
              onClick={() => {
                startSession("MB WAY")
                router.push(href("07-3"))
              }}
              className="text-center"
            >
              I&apos;ve approved it in MB WAY
            </CtaButton>
            <TextButton href={href("07-1")} className="text-text-danger hover:bg-surface-danger-subtle/60">
              Cancel request
            </TextButton>
          </>
        )
      }
    >
      <div className="flex h-[170px] items-center justify-center rounded-[28px] bg-surface-muted">
        <span className="rounded-2xl bg-surface-card px-3.5 py-2 text-[12px] leading-[1.32] font-medium text-text-secondary">
          {expired ? "request expired" : "confirm in the MB WAY app"}
        </span>
      </div>
      {expired ? (
        <ScreenTitle muted="expired">Request</ScreenTitle>
      ) : (
        <ScreenTitle muted="in the MB WAY app">Confirm</ScreenTitle>
      )}
      <InfoCard variant="brand" overline={expired ? "Nothing was charged" : "Request expires in"}>
        <span className="text-[56px] leading-[1.04] font-bold tracking-[-0.03em] text-indigo-500 tabular-nums" aria-live="off">
          {mmss(left)}
        </span>
        <span className="text-[14px] leading-[1.32] font-medium text-text-inverse-muted" suppressHydrationWarning>
          {expired ? `The ${eur(q.total)} request wasn't approved in time.` : `We sent a ${eur(q.total)} request.`}
        </span>
      </InfoCard>
      <p className="text-[12px] leading-[1.32] font-medium text-text-secondary">Cover only starts once the payment is approved.</p>
    </PhoneScreen>
  )
}
