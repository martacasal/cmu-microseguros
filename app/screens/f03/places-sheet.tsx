"use client"

import * as React from "react"
import { CtaButton, TextButton, TextField } from "@/components/pulse"
import { PLACES } from "@/lib/places"

/** Manual place picker (03.1, 06.1): search + a short list of Porto spots. Fixed to the screen, so it opens in view on a long, scrolled page too. */
export function PlacesSheet({
  value,
  onPick,
  onClose,
}: {
  value: string
  onPick: (name: string) => void
  onClose: () => void
}) {
  const [q, setQ] = React.useState("")
  const [picked, setPicked] = React.useState(value)
  const list = PLACES.filter((p) => `${p.name} ${p.area}`.toLowerCase().includes(q.trim().toLowerCase()))
  return (
    <>
      <div aria-hidden onClick={onClose} className="fixed inset-0 z-40 bg-surface-inverse/50" />
      <div
        role="dialog"
        aria-label="Choose your place"
        className="fixed inset-x-0 bottom-0 z-50 flex max-h-[85%] flex-col gap-3 overflow-y-auto rounded-t-[32px] bg-surface-page px-[30px] pt-3 pb-[30px] md:inset-x-auto md:bottom-8 md:left-1/2 md:w-[calc(100%-4rem)] md:max-w-[560px] md:-translate-x-1/2 md:rounded-[32px] md:px-8 md:pb-8 md:shadow-xl"
      >
        <span aria-hidden className="mx-auto h-[5px] w-10 shrink-0 rounded-[3px] bg-border-subtle" />
        <p className="font-title text-[28px] leading-[1.04] font-bold tracking-[-0.005em] text-balance">Where do you usually go?</p>
        <TextField label="Search" placeholder="e.g. Matosinhos" autoComplete="off" value={q} onChange={(e) => setQ(e.target.value)} />
        <div role="radiogroup" aria-label="Places" className="flex flex-col rounded-[28px] bg-surface-card px-4 py-1.5">
          {list.length === 0 && <p className="py-3 text-[14px] text-text-secondary">No places match. Try another name.</p>}
          {list.map((p) => (
            <button
              key={p.name}
              type="button"
              role="radio"
              aria-checked={picked === p.name}
              onClick={() => setPicked(p.name)}
              className="flex min-h-14 items-center justify-between gap-3 border-b border-border-subtle py-3 text-left last:border-b-0"
            >
              <span className="flex flex-col leading-[1.32]">
                <span className="text-[15px] font-semibold">{p.name}</span>
                <span className="text-[13px] text-text-secondary">{p.area}, Porto</span>
              </span>
              <span
                aria-hidden
                className={
                  picked === p.name
                    ? "size-[22px] shrink-0 rounded-full border-[6px] border-surface-brand"
                    : "size-[22px] shrink-0 rounded-full border-2 border-border-subtle"
                }
              />
            </button>
          ))}
        </div>
        <CtaButton disabled={!picked} onClick={() => onPick(picked)} className="text-center">
          Use this place
        </CtaButton>
        <TextButton onClick={onClose}>Cancel</TextButton>
      </div>
    </>
  )
}
