"use client"

import Image from "next/image"
import Link from "next/link"
import { cn } from "cn"
import { duration, eur } from "@/lib/price"
import { activityLabel, sessionPrice, useClock, useStore } from "@/lib/session-store"
import { href } from "../types"

/**
 * 04.2 top: the one thing to do next. Last plan, ready to turn on again, with its price, so the
 * person can act without reading anything else.
 */
export function SuggestionCard() {
  const { session } = useStore()
  const now = useClock()
  const price = sessionPrice(session, now).total
  return (
    <div className="flex flex-col gap-4 rounded-[28px] bg-surface-info px-5 pt-[18px] pb-5">
      <div className="flex flex-col gap-1.5">
        <span className="text-[13px] font-semibold tracking-[0.06em] text-text-secondary-on-info uppercase">Same as last time?</span>
        <span className="text-[24px] leading-[1.2] font-semibold tracking-[-0.015em] text-balance">
          {activityLabel(session)} at {session.place}
        </span>
        <span className="text-[14px] leading-[1.32] font-medium text-text-secondary-on-info" suppressHydrationWarning>
          {duration(session.durationMin)}, up to {eur(price)}. Ends on its own.
        </span>
      </div>
      <Link
        href={href("05-1")}
        className="inline-flex h-12 items-center justify-center rounded-full bg-surface-brand text-[16px] font-semibold text-text-inverse transition-colors hover:bg-surface-brand/90"
      >
        Turn on cover
      </Link>
    </div>
  )
}

/** Minutes covered per week this month: adds up to the 3h40 in the title. Week 1 had no sessions. */
const WEEKS = [
  { label: "Week 1", min: 0 },
  { label: "Week 2", min: 70 },
  { label: "Week 3", min: 30 },
  { label: "Week 4", min: 120 },
]

/** 04.2 middle: this month at a glance. One bar per week, so "3 of 4 weeks" can be seen, not decoded. */
export function MonthCard() {
  const max = Math.max(...WEEKS.map((w) => w.min))
  const active = WEEKS.filter((w) => w.min > 0).length
  return (
    <Link
      href={href("10-1")}
      className="flex flex-col gap-4 rounded-[28px] bg-surface-card px-5 py-[18px] transition-opacity hover:opacity-90"
    >
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-[17px] leading-[1.2] font-semibold">
          {active} of {WEEKS.length} weeks active
        </span>
        <span className="text-[13px] font-semibold text-text-secondary">History ›</span>
      </div>
      <div className="flex h-[92px] items-end gap-2.5" aria-hidden>
        {WEEKS.map((w, i) => (
          <div key={w.label} className="flex flex-1 flex-col items-center gap-1.5">
            <span className="text-[13px] font-semibold text-text-secondary">{w.min ? duration(w.min) : "–"}</span>
            <span
              className={cn(
                "w-full rounded-[8px]",
                w.min === 0 ? "bg-surface-muted" : i === WEEKS.length - 1 ? "bg-progress-fill" : "bg-periwinkle-200"
              )}
              style={{ height: w.min ? Math.max(14, (w.min / max) * 56) : 8 }}
            />
          </div>
        ))}
      </div>
      <div className="-mt-2 flex gap-2.5 text-center text-[13px] font-semibold text-text-secondary" aria-hidden>
        {WEEKS.map((w, i) => (
          <span key={w.label} className="flex-1">
            {i === WEEKS.length - 1 ? "This week" : w.label}
          </span>
        ))}
      </div>
      <p className="sr-only">
        {WEEKS.map((w) => `${w.label}: ${w.min ? duration(w.min) : "no sessions"}`).join(". ")}
      </p>
    </Link>
  )
}

type Story = {
  /** the activity this story is about, by name ("football", "surfing"), shown first to who does it */
  sport: string | null
  kind: string
  title: string
  meta: string
  image: string
  alt: string
  to: string
}

const img = (id: string) => `https://images.unsplash.com/${id}?w=560&h=320&fit=crop&auto=format&q=70`

/** Stories for the feed. Photos: Unsplash (free licence). Sport stories match the person's activity first. */
const STORIES: Story[] = [
  {
    sport: "football",
    kind: "Football tips",
    title: "Warm-ups that help prevent ankle sprains",
    meta: "4 min read",
    image: img("photo-1505250469679-203ad9ced0cb"),
    alt: "A player juggling a football on grass",
    to: "06-2",
  },
  {
    sport: null,
    kind: "Cover guide",
    title: "What to do if you get hurt",
    meta: "Quick guide",
    image: img("photo-1555301989-b1a6b0f1c0b0"),
    alt: "One person helping another get up",
    to: "11-1",
  },
  {
    sport: null,
    kind: "Your streak",
    title: "3 weeks in a row. Going for 4?",
    meta: "Your progress",
    image: img("photo-1774793152589-29e2939ac23f"),
    alt: "A man running along a park path",
    to: "10-1",
  },
  {
    sport: "surfing",
    kind: "Surf conditions",
    title: "Swell coming to Ericeira this weekend",
    meta: "2 min read",
    image: img("photo-1549625935-e40596ba38fb"),
    alt: "A surfer riding a wave",
    to: "05-1",
  },
]

/**
 * Stories for someone who has never turned cover on: nothing to personalise yet, so they explain
 * the product and nudge the first session instead of following a sport.
 */
export const STARTER_STORIES: Story[] = [
  {
    sport: null,
    kind: "Getting started",
    title: "How PULSE works in 30 seconds",
    meta: "0:30 video",
    image: img("photo-1774793152589-29e2939ac23f"),
    alt: "A man running along a park path",
    to: "13-1",
  },
  {
    sport: null,
    kind: "Cover guide",
    title: "What’s covered, in plain English",
    meta: "Quick guide",
    image: img("photo-1505250469679-203ad9ced0cb"),
    alt: "A player juggling a football on grass",
    to: "06-2",
  },
  {
    sport: null,
    kind: "Cover guide",
    title: "What to do if you get hurt",
    meta: "Quick guide",
    image: img("photo-1555301989-b1a6b0f1c0b0"),
    alt: "One person helping another get up",
    to: "11-1",
  },
  {
    sport: null,
    kind: "Motivation",
    title: "First session? Start small, start today.",
    meta: "Tip",
    image: img("photo-1549625935-e40596ba38fb"),
    alt: "A surfer riding a wave",
    to: "05-1",
  },
]

/**
 * 04.1 top, for someone new: the same "one thing to do next" card as 04.2, but there is no last
 * plan yet, so it asks for the first one and says the two things that make it feel safe to try.
 */
export function FirstCoverCard() {
  return (
    <div className="flex flex-col gap-4 rounded-[28px] bg-surface-info px-5 pt-[18px] pb-5">
      <div className="flex flex-col gap-1.5">
        <span className="text-[13px] font-semibold tracking-[0.06em] text-text-secondary-on-info uppercase">Your first cover</span>
        <span className="text-[24px] leading-[1.2] font-semibold tracking-[-0.015em] text-balance">
          Pick an activity, see the price first
        </span>
        <span className="text-[14px] leading-[1.32] font-medium text-text-secondary-on-info">
          At least 1h00, then by the minute. Ends on its own.
        </span>
      </div>
      <Link
        href={href("05-1")}
        className="inline-flex h-12 items-center justify-center rounded-full bg-surface-brand text-[16px] font-semibold text-text-inverse transition-colors hover:bg-surface-brand/90"
      >
        Turn on cover
      </Link>
    </div>
  )
}

const STEPS = [
  { title: "Pick", text: "activity and time, see the price first" },
  { title: "Turn on", text: "at least 1h00, then by the minute; switches off by itself" },
  { title: "If you need it, ask for help", text: "112 first, then a person from our team" },
]

/** 04.1 middle: where 04.2 shows the month, someone new sees how it works, in three steps. */
export function HowItWorksCard() {
  return (
    <Link
      href={href("13-1")}
      className="flex flex-col gap-4 rounded-[28px] bg-surface-card px-5 py-[18px] transition-opacity hover:opacity-90"
    >
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-[17px] leading-[1.2] font-semibold">How it works</span>
        <span className="text-[13px] font-semibold text-text-secondary">Help ›</span>
      </div>
      <ol className="flex flex-col gap-3">
        {STEPS.map((step, i) => (
          <li key={step.title} className="flex items-start gap-3">
            <span
              className={cn(
                "flex size-7 shrink-0 items-center justify-center rounded-full text-[13px] font-semibold",
                i === 0 ? "bg-surface-info text-text-primary" : "bg-surface-muted text-text-primary"
              )}
            >
              {i + 1}
            </span>
            <span className="flex flex-col gap-0.5 pt-[3px]">
              <span className="text-[15px] leading-[1.2] font-semibold">{step.title}</span>
              <span className="text-[13px] leading-[1.32] font-medium text-text-secondary">{step.text}</span>
            </span>
          </li>
        ))}
      </ol>
    </Link>
  )
}

/**
 * "For you": news-style cards with a photo. With no stories given (04.2) they are personalised to
 * the activity the person does; 04.1 passes the generic starter set, with no "Picked for you".
 */
export function ForYou({ stories: given }: { stories?: Story[] } = {}) {
  const { session } = useStore()
  const mine = (s: Story) => !given && s.sport !== null && s.sport === activityLabel(session).toLowerCase()
  const stories = given ?? [...STORIES.filter(mine), ...STORIES.filter((s) => !mine(s))]
  return (
    <section aria-labelledby="for-you" className="flex flex-col gap-3">
      <h2 id="for-you" className="text-[17px] leading-[1.2] font-semibold">
        For you
      </h2>
      <div className="-mx-[30px] flex snap-x scroll-px-[30px] gap-3 overflow-x-auto px-[30px] pb-1 [scrollbar-width:none]">
        {stories.map((s) => (
          <Link
            key={s.title}
            href={href(s.to)}
            className="flex w-[236px] shrink-0 snap-start flex-col overflow-hidden rounded-[28px] bg-surface-card transition-opacity hover:opacity-90"
          >
            <div className="relative h-[132px] w-full bg-surface-muted">
              <Image src={s.image} alt={s.alt} fill sizes="236px" className="object-cover" />
              {mine(s) && (
                <span className="absolute top-3 left-3 rounded-full bg-surface-card px-2.5 py-1 text-[13px] font-semibold text-text-primary">
                  Picked for you
                </span>
              )}
            </div>
            <div className="flex flex-1 flex-col gap-1.5 px-4 pt-3 pb-4">
              <span className="text-[13px] font-semibold tracking-[0.06em] text-text-secondary uppercase">{s.kind}</span>
              <span className="text-[17px] leading-[1.2] font-semibold tracking-[-0.015em] text-balance">{s.title}</span>
              <span className="mt-auto pt-1 text-[13px] font-medium text-text-secondary">{s.meta}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
