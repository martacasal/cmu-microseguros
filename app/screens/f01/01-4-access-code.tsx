import Link from "next/link"
import { CtaButton, ScreenTitle } from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { href } from "../types"
import { CodeInput } from "./_parts"
import { BackButton } from "../trail"
import { AccountMode } from "../account-mode"

/** 01.4 Access code · Figma 254:2257 */
export default function AccessCode() {
  return (
    <PhoneScreen
      title="Log in"
      left={<BackButton fallback={href("01-3")} />}
      footer={
        <CtaButton href={href("04-1")} className="text-center">
          Log in
        </CtaButton>
      }
    >
      <AccountMode kind="existing" />
      <ScreenTitle>Confirm your email</ScreenTitle>
      <p className="text-[15px] leading-[1.32] text-text-secondary">
        We sent a 6-digit code to name@email.com.{" "}
        <Link href={href("01-3")} className="inline-flex min-h-11 items-center font-semibold text-indigo-500 underline underline-offset-2">
          Not you? Change email
        </Link>
      </p>
      {/* the code sits in the middle of the free space, not under the title */}
      <div className="my-auto flex flex-col gap-3 py-6">
        <CodeInput defaultValue="472" nextHref={href("04-1")} />
        <p className="text-center text-[13px] leading-[1.32] font-medium text-text-secondary">
          You can paste the code. Resend in 0:30
        </p>
      </div>
    </PhoneScreen>
  )
}
