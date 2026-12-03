"use client"

import * as React from "react"
import { CheckRow, Chip, CtaButton, RoundButton, ScreenTitle, TextButton, TextField } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { href } from "../types"
import { useFrom } from "@/lib/use-from"

const RELATIONS = ["Family", "Friend", "Partner", "Other"]

/** 03.3 Emergency contact · Figma 254:2393 */
export default function EmergencyContact() {
  const [relation, setRelation] = React.useState("Family")
  // Opened from Profile (10.4): editing, so every way out goes back there instead of on to 03.4.
  const from = useFrom()
  const done = from ? href(from) : href("03-4")
  return (
    <PhoneScreen
      title="Emergency"
      left={<RoundButton icon="back" href={from ? href(from) : href("03-2")} aria-label="Back" />}
      right={<RoundButton icon="help" href={href("13-2")} aria-label="Help" />}
      contentClassName="gap-3"
      footer={
        <>
          <CtaButton href={done} className="text-center">
            Save
          </CtaButton>
          <TextButton href={done}>{from ? "Cancel" : "Add later"}</TextButton>
        </>
      }
    >
      <ScreenTitle muted="contact">Emergency</ScreenTitle>
      <TextField label="Name" autoComplete="off" placeholder="e.g. Marta Silva" />
      <TextField label="Mobile" type="tel" placeholder="+351 9XX XXX XXX" />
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
