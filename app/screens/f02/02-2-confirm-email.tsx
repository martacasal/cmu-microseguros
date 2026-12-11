"use client"

import * as React from "react"
import Link from "next/link"
import { CtaButton, RoundButton, ScreenTitle } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { useStore } from "@/lib/session-store"
import { href } from "../types"
import { CodeInput } from "../f01/_parts"
import { BackButton } from "../trail"

const RESEND_AFTER = 30

/** 02.2 Confirm email · Figma 254:2302 — any 6-digit code is accepted in the prototype. */
export default function ConfirmEmail() {
  const { user } = useStore()
  const [code, setCode] = React.useState("")
  const [left, setLeft] = React.useState(RESEND_AFTER)
  const [resent, setResent] = React.useState(false)
  const [tried, setTried] = React.useState(false)

  React.useEffect(() => {
    if (left <= 0) return
    const t = setTimeout(() => setLeft((s) => s - 1), 1000)
    return () => clearTimeout(t)
  }, [left])

  const complete = code.length === 6
  return (
    <PhoneScreen
      title="1 of 3"
      left={<BackButton fallback={href("02-1")} />}
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
      footer={
        <CtaButton href={complete ? href("02-3") : undefined} onClick={() => !complete && setTried(true)} className="text-center">
          Confirm
        </CtaButton>
      }
    >
      <ScreenTitle>Confirm your email</ScreenTitle>
      <p className="text-[15px] leading-[1.32] text-text-secondary">
        We sent a 6-digit code to <span className="font-semibold text-text-primary">{user.email || "your email"}</span>.{" "}
        <Link href={href("02-1")} className="inline-flex min-h-11 items-center font-semibold text-indigo-500 underline underline-offset-2">
          Not you? Change email
        </Link>
      </p>
      <CodeInput onValueChange={setCode} />
      {tried && !complete && (
        <p role="alert" className="text-[14px] leading-[1.32] font-medium text-text-danger">
          Enter the 6-digit code from the email.
        </p>
      )}
      <p aria-live="polite" className="flex min-h-11 items-center text-[13px] leading-[1.32] font-medium text-text-secondary">
        {left > 0 ? (
          <>You can paste the code. Resend in 0:{String(left).padStart(2, "0")}</>
        ) : (
          <button
            type="button"
            onClick={() => {
              setLeft(RESEND_AFTER)
              setResent(true)
            }}
            className="min-h-11 font-semibold text-text-primary underline underline-offset-2"
          >
            Resend code
          </button>
        )}
        {resent && left > 0 && <span className="ml-1">New code sent.</span>}
      </p>
    </PhoneScreen>
  )
}
