import {
  CtaButton,
  ScreenTitle,
  LinkOrButton,
  PulseLogo,
  PulseWaves,
  TextButton,
} from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { href } from "../types"

/** 01.1 Welcome · Figma 254:2145 — wireframe black → navy inverse surface, white bars → indigo. */
export default function Welcome() {
  return (
    <PhoneScreen
      tone="accent"
      header={false}
      logo={false}
      contentClassName="pt-32 sm:pt-20"
      footer={
        <>
          <CtaButton variant="inverse" href={href("01-2")}>
            See how much it costs
          </CtaButton>
          <TextButton
            href={href("01-3")}
            className="text-text-inverse hover:bg-surface-inverse-raised"
          >
            I already have an account
          </TextButton>
          <LinkOrButton
            href={href("06-4")}
            className="mt-6 w-full text-center text-[13px] leading-[1.32] text-text-inverse-muted underline underline-offset-2"
          >
            This insurance is guaranteed by Allianz. Read all
          </LinkOrButton>
        </>
      }
    >
      <div className="flex flex-col items-start gap-5">
        <PulseLogo className="h-[62px] text-text-inverse" />
        <ScreenTitle size={36} tone="inverse">
          Insurance only while you&apos;re active.
        </ScreenTitle>
        <span className="w-fit rounded-full bg-yellow-400 px-2.5 py-[5px] text-[13px] font-semibold tracking-[0.04em] text-text-primary">
          COVER ON DEMAND
        </span>
      </div>
      <div className="flex min-h-0 flex-1 items-center">
        <PulseWaves height={170} />
      </div>
    </PhoneScreen>
  )
}
