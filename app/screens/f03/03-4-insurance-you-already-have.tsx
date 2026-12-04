"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { CheckRow, CtaButton, InfoCard, RoundButton, ScreenTitle } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { setOnboarding, useHomeId, useStore, withStoreSeed } from "@/lib/session-store"
import { href } from "../types"
import { OnboardingSkip } from "./_parts"

const OPTIONS = ["Health insurance", "Personal accident or life", "Bank or card insurance", "None / not sure"]

/**
 * 03.4 Insurance you already have · Figma 254:2414 — last step of the profile set-up; ends at home
 * (04.3 during a session, 04.1 otherwise).
 * Design note (was "[V]" on screen): what PULSE adds on top of other insurance is to be confirmed with the insurer.
 */
function InsuranceYouAlreadyHaveForm() {
  const router = useRouter()
  const home = useHomeId()
  const { onboarding } = useStore()
  const [picked, setPicked] = React.useState<string[]>(onboarding.existingInsurance)
  const toggle = (o: string, v: boolean) => setPicked((p) => (v ? [...p.filter((x) => x !== o), o] : p.filter((x) => x !== o)))
  return (
    <PhoneScreen
      title="Your insurance"
      left={<RoundButton icon="back" href={href("03-3")} aria-label="Back" />}
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
      contentClassName="gap-2.5"
      footer={
        <>
          <CtaButton
            onClick={() => {
              setOnboarding({ existingInsurance: picked })
              router.push(href(home))
            }}
            className="text-center"
          >
            Save
          </CtaButton>
          <OnboardingSkip />
        </>
      }
    >
      <ScreenTitle muted="have insurance?">Do you already</ScreenTitle>
      {OPTIONS.map((o) => (
        <CheckRow key={o} label={o} checked={picked.includes(o)} onCheckedChange={(v) => toggle(o, v)} />
      ))}
      <InfoCard
        variant="brand"
        title="What PULSE adds"
        titleSize={17}
        description="Costs of an accident during the activity you cover, on top of what your other insurance pays."
      />
    </PhoneScreen>
  )
}

export default withStoreSeed(InsuranceYouAlreadyHaveForm)
