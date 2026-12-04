"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { CheckRow, Chip, CtaButton, RoundButton, ScreenTitle, TextButton, TextField } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { setOnboarding, useStore, withStoreSeed } from "@/lib/session-store"
import { useFrom } from "@/lib/use-from"
import { maskPhone, phoneError } from "@/lib/validate"
import { href } from "../types"
import { OnboardingSkip } from "./_parts"

const RELATIONS = ["Family", "Friend", "Partner", "Other"]

/** 03.3 Emergency contact · Figma 254:2393 — Save unlocks once name and mobile are valid. */
function EmergencyContactForm() {
  const router = useRouter()
  const { onboarding } = useStore()
  const saved = onboarding.emergencyContact
  const [name, setName] = React.useState(saved?.name ?? "")
  const [phone, setPhone] = React.useState(saved?.phone ?? "")
  const [relation, setRelation] = React.useState(saved?.relation ?? "Family")
  const [touched, setTouched] = React.useState<Record<string, boolean>>({})
  // Opened from Profile (10.4) or 07.3: editing, so every way out goes back there instead of on to 03.4.
  const from = useFrom()
  const done = from ? href(from) : href("03-4")

  const errors = { name: name.trim().length < 2 ? "Enter the contact's name." : undefined, phone: phoneError(phone) }
  const valid = !errors.name && !errors.phone

  return (
    <PhoneScreen
      title="Emergency"
      left={<RoundButton icon="back" href={from ? href(from) : href("03-2")} aria-label="Back" />}
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
      contentClassName="gap-3"
      footer={
        <>
          <CtaButton
            disabled={!valid}
            onClick={() => {
              setOnboarding({ emergencyContact: { name: name.trim(), phone, relation } })
              router.push(done)
            }}
            className="text-center"
          >
            Save
          </CtaButton>
          {from ? <TextButton href={done}>Cancel</TextButton> : <OnboardingSkip next="03-4" />}
        </>
      }
    >
      <ScreenTitle muted="contact">Emergency</ScreenTitle>
      <TextField
        label="Name"
        autoComplete="off"
        placeholder="e.g. Marta Silva"
        value={name}
        onChange={(e) => setName(e.target.value)}
        onBlur={() => setTouched((t) => ({ ...t, name: true }))}
        error={touched.name ? errors.name : undefined}
      />
      <TextField
        label="Mobile"
        type="tel"
        inputMode="tel"
        autoComplete="off"
        placeholder="+351 9XX XXX XXX"
        value={phone}
        onChange={(e) => setPhone(maskPhone(e.target.value))}
        onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
        error={touched.phone ? errors.phone : undefined}
      />
      <div className="flex flex-wrap gap-2">
        {RELATIONS.map((r) => (
          <Chip key={r} selected={relation === r} onClick={() => setRelation(r)}>
            {r}
          </Chip>
        ))}
      </div>
      <CheckRow label="Only notify when I ask for help" defaultChecked />
    </PhoneScreen>
  )
}

export default withStoreSeed(EmergencyContactForm)
