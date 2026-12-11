import { eur } from "@/lib/price"

/**
 * The price estimate, read like a ride option: what and when on the left, the price big on the
 * right. With credit, the price you pay leads and the full price sits struck through under it.
 * Short tags say how billing works (and any credit); the full breakdown lives in 06.3 Why this price.
 */
export function EstimateCard({
  title,
  when,
  total,
  toPay,
  tags,
}: {
  title: string
  when: string
  total: number
  /** what is left to pay after credit; leave out when there is no credit */
  toPay?: number
  tags: string[]
}) {
  const discounted = toPay !== undefined && toPay < total
  return (
    <div aria-live="polite" className="flex items-start gap-3 rounded-[28px] bg-surface-info px-5 py-[18px] leading-[1.2]">
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <p className="text-[20px] font-semibold tracking-[-0.015em]">{title}</p>
        <p className="text-[15px] font-medium text-text-secondary-on-info" suppressHydrationWarning>
          {when}
        </p>
        <div className="mt-1 flex flex-wrap gap-1.5">
          {tags.map((t) => (
            <span key={t} className="rounded-full bg-surface-card px-2.5 py-1 text-[12px] font-semibold">
              {t}
            </span>
          ))}
        </div>
      </div>
      <div className="flex shrink-0 flex-col items-end gap-1 tabular-nums" suppressHydrationWarning>
        <p className="text-[28px] leading-[1.04] font-bold tracking-[-0.03em]">{eur(discounted ? toPay : total)}</p>
        {discounted && (
          <p className="text-[15px] font-medium text-text-secondary-on-info line-through">
            <span className="sr-only">was </span>
            {eur(total)}
          </p>
        )}
      </div>
    </div>
  )
}

/** The one billing rule that applies to this estimate, in a few words. */
export function billingTag(q: { breakdown: { key: string }[]; billedMinutes: number }, minutes: number, minimum: string, minDuration: string) {
  if (q.breakdown.some((r) => r.key === "minimum")) return `${minimum} minimum`
  if (q.billedMinutes > minutes) return `${minDuration} minimum`
  return "1h00 minimum, then by the minute"
}
