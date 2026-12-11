import * as React from "react"
import { cn } from "cn"
import { withNumberFont } from "./title-numbers"

/**
 * Screen title, 36px bold. A title that is one sentence is one colour ("Your gear", "Confirm your
 * email"). `muted` is only for context that isn't part of the sentence: a place, a time, a period
 * ("Football / at Parque da Cidade", "You're covered / until 19:30"). Lines are balanced, so a
 * title never ends with one word alone on its last line.
 */
function ScreenTitle({
  children,
  muted,
  size = 36,
  eyebrow,
  tone = "default",
  inline = false,
  className,
}: {
  children: React.ReactNode
  muted?: React.ReactNode
  size?: number
  eyebrow?: React.ReactNode
  tone?: "default" | "inverse"
  /** Keep both parts on one line when they fit; wrap only when they don't. */
  inline?: boolean
  className?: string
}) {
  return (
    <div data-slot="screen-title" className={cn("flex flex-col gap-3.5", className)}>
      {eyebrow && (
        <p className={cn("text-[15px]", tone === "inverse" ? "text-text-inverse-muted" : "text-text-secondary")}>{eyebrow}</p>
      )}
      <h1 className="font-title leading-[1.04] font-bold tracking-[-0.005em] text-balance" style={{ fontSize: size }}>
        <span className={tone === "inverse" ? "text-text-inverse" : "text-text-primary"}>{withNumberFont(children)}</span>
        {muted && (
          <>
            {inline ? " " : <br />}
            <span className={tone === "inverse" ? "text-periwinkle-200" : "text-text-secondary"}>{withNumberFont(muted)}</span>
          </>
        )}
      </h1>
    </div>
  )
}

export { ScreenTitle }
