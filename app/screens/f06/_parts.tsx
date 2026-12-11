import * as React from "react"
import Link from "next/link"
import { cn } from "cn"
import { LocationMap } from "@/components/pulse/location-map"
import { eur } from "@/lib/price"

/**
 * "Why this price" card (06.1 and 06.3): the price as a plain sum, one line per part, so it reads
 * "Time €1.41 + Dark hours €0.35 + Minimum charge €0.74 = €2.50". A part that adds nothing reads
 * "Included" instead of €0.00, so it never looks like something free or missing.
 */
export function PriceSum({
  title,
  rows,
  total,
  href,
}: {
  title: string
  rows: { label: string; amount: number }[]
  total: number
  href?: string
}) {
  const body = (
    <>
      <div className="flex items-baseline justify-between">
        <p className="text-[17px] leading-[1.2] font-semibold">{title}</p>
        {href && <span className="text-[14px] font-semibold text-text-secondary">See why ›</span>}
      </div>
      <ul className="mt-1 flex flex-col">
        {rows.map((r, i) => (
          <li key={r.label} className="flex items-baseline gap-2 border-b border-border-subtle py-2.5 text-[15px] leading-[1.32]">
            <span aria-hidden className="w-3 shrink-0 font-semibold text-text-secondary">
              {i === 0 ? "" : "+"}
            </span>
            <span className="flex-1 font-medium">{r.label}</span>
            <span className={cn("font-semibold tabular-nums", r.amount ? "text-text-primary" : "text-text-secondary")}>
              {r.amount ? eur(r.amount) : "Included"}
            </span>
          </li>
        ))}
        <li className="flex items-baseline gap-2 pt-2.5 text-[17px] leading-[1.32] font-bold">
          <span aria-hidden className="w-3 shrink-0 text-text-secondary">=</span>
          <span className="flex-1">Total</span>
          <span className="tabular-nums">{eur(total)}</span>
        </li>
      </ul>
    </>
  )
  const cls = cn("flex w-full flex-col gap-1 rounded-[28px] bg-surface-card px-5 py-[18px] text-left text-text-primary", href && "transition-opacity hover:opacity-90")
  return href ? (
    <Link href={href} className={cls}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  )
}

/** Which breakdown rows a price shows: risk always ("Included" when it adds nothing), the rest only when they add something. */
export const visibleRows = (rows: { key: string; label: string; amount: number }[]) => rows.filter((r) => r.key === "time" || r.key === "risk" || r.amount > 0)

/** Map card showing the position used for pricing (vector map). */
export function LocationCard({
  lat,
  lng,
  note,
  actions,
}: {
  lat: number
  lng: number
  note: string
  /** "Use my location" / "Choose place" when the place isn't confirmed */
  actions?: React.ReactNode
}) {
  return (
    <div className="flex w-full shrink-0 flex-col gap-3 rounded-[28px] bg-surface-card p-3 text-text-primary">
      <div className="relative h-[132px] shrink-0 overflow-hidden rounded-[20px] bg-progress-track">
        <LocationMap lat={lat} lng={lng} className="absolute inset-0" />
        <span className="absolute top-1/2 left-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-white bg-surface-brand shadow-md" />
        <span className="absolute right-2 bottom-1 rounded bg-white/80 px-1 text-[11px] text-text-secondary">© OpenStreetMap</span>
      </div>
      <div className="flex flex-col gap-2 px-2 pb-1">
        <p className="text-[14px] leading-[1.32] text-text-secondary">{note}</p>
        {actions && <div className="flex flex-wrap gap-x-5 gap-y-2">{actions}</div>}
      </div>
    </div>
  )
}

/** Covered (periwinkle) / not covered (sand) bento card used on 06.1 and 06.2. */
export function CoverItem({
  covered,
  title,
  className,
  children,
  footer,
  href,
}: {
  covered: boolean
  title: React.ReactNode
  className?: string
  children?: React.ReactNode
  footer?: React.ReactNode
  href?: string
}) {
  const sub = covered ? "text-text-secondary-on-info" : "text-text-secondary"
  const body = (
    <>
      <p className="text-[17px] leading-[1.32] font-semibold">
        {covered ? "✓" : "✕"} {title}
      </p>
      {children && <div className={cn("text-[14px] leading-[1.32] font-medium", sub)}>{children}</div>}
      {footer && <p className={cn("mt-auto text-[13px] leading-[1.32] font-medium", sub)}>{footer}</p>}
    </>
  )
  const cls = cn(
    "flex flex-col gap-1.5 overflow-hidden rounded-[28px] p-[18px] text-left text-text-primary",
    covered ? "bg-surface-info" : "bg-surface-muted",
    href && "transition-opacity hover:opacity-90",
    className
  )
  return href ? (
    <Link href={href} className={cls}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  )
}

/**
 * What a session covers and doesn't, in one card: ticks first, crosses after, each with its limit or
 * reason. Replaces the two half-empty tiles on the quote.
 */
export function CoverList({
  covered,
  notCovered,
  href,
}: {
  covered: { label: string; detail: string }[]
  notCovered: { label: string; detail: string }[]
  href: string
}) {
  const row = (ok: boolean) =>
    function Row(r: { label: string; detail: string }) {
      return (
        <li key={r.label} className="flex items-center gap-3 border-b border-border-subtle py-3 last:border-b-0">
          <span
            aria-hidden
            className={cn(
              "flex size-7 shrink-0 items-center justify-center rounded-full text-[14px] font-bold",
              ok ? "bg-surface-info text-indigo-500" : "bg-surface-muted text-text-secondary"
            )}
          >
            {ok ? "✓" : "✕"}
          </span>
          <span className="flex-1 text-[15px] leading-[1.32] font-semibold">
            <span className="sr-only">{ok ? "Covered: " : "Not covered: "}</span>
            {r.label}
          </span>
          <span className="text-right text-[13px] leading-[1.32] font-medium text-text-secondary">{r.detail}</span>
        </li>
      )
    }
  return (
    <div className="flex flex-col rounded-[28px] bg-surface-card px-5 pt-[18px] pb-2">
      <div className="flex items-baseline justify-between">
        <p className="text-[17px] leading-[1.2] font-semibold">What&apos;s covered</p>
        <Link href={href} className="text-[13px] font-semibold text-text-secondary">
          See all ›
        </Link>
      </div>
      <ul className="mt-1">
        {covered.map(row(true))}
        {notCovered.map(row(false))}
      </ul>
    </div>
  )
}
