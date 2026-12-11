"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { CtaButton, RoundButton, ScreenTitle, TextField } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { setUser, useStore, withStoreSeed } from "@/lib/session-store"
import { NOT_ELIGIBLE, dobError, maskDob, maskPhone, nameError, phoneError } from "@/lib/validate"
import { href } from "../types"
import { BackButton } from "../trail"

/**
 * 02.3 Policy details · Figma 254:2323
 * Design note (was a "[V]" tag on screen): tax ID and address depend on the insurer.
 */
function PolicyDetailsForm() {
  const router = useRouter()
  const { user } = useStore()
  const [name, setName] = React.useState(user.name)
  const [dob, setDob] = React.useState(user.dob)
  const [phone, setPhone] = React.useState(user.phone)
  const [touched, setTouched] = React.useState<Record<string, boolean>>({})
  const [today] = React.useState(() => new Date())

  const errors = { name: nameError(name), dob: dobError(dob, today), phone: phoneError(phone) }
  // Outside 18–50 is a real answer, not a typo: let them continue and show 12.1 Age not eligible.
  const under18 = errors.dob != null && NOT_ELIGIBLE.includes(errors.dob)
  const valid = !errors.name && !errors.phone && (!errors.dob || under18)
  const show = (k: keyof typeof errors) => (touched[k] ? errors[k] : undefined)
  const touch = (k: string) => setTouched((t) => ({ ...t, [k]: true }))

  return (
    <PhoneScreen
      title="2 of 3"
      left={<BackButton fallback={href("02-2")} />}
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
     
      footer={
        <CtaButton
          onClick={() => {
            // always tappable: too early, it points at what's missing instead of sitting greyed out
            if (!valid) return setTouched({ name: true, dob: true, phone: true })
            setUser({ name: name.trim(), dob, phone })
            router.push(href(under18 ? "12-1" : "02-4"))
          }}
          className="text-center"
        >
          Continue
        </CtaButton>
      }
    >
      <ScreenTitle>Policy details</ScreenTitle>
      <TextField
        label="Full name"
        autoComplete="name"
        placeholder="As on your ID"
        value={name}
        onChange={(e) => setName(e.target.value)}
        onBlur={() => touch("name")}
        error={show("name")}
      />
      <TextField
        label="Date of birth"
        inputMode="numeric"
        autoComplete="bday"
        placeholder="DD/MM/YYYY"
        value={dob}
        onChange={(e) => setDob(maskDob(e.target.value))}
        onBlur={() => touch("dob")}
        error={show("dob")}
        helper="Cover is for ages 18 to 50. Your age doesn't change the price."
      />
      <TextField
        label="Mobile"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        placeholder="+351 9XX XXX XXX"
        value={phone}
        onChange={(e) => setPhone(maskPhone(e.target.value))}
        onBlur={() => touch("phone")}
        error={show("phone")}
      />
    </PhoneScreen>
  )
}

export default withStoreSeed(PolicyDetailsForm)
