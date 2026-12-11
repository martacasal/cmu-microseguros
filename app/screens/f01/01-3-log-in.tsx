import {
  CtaButton,
  
  ScreenTitle,
  SecondaryButton,
  TextField,
} from "@/components/pulse"
import { PhoneScreen } from "@/components/screen/phone-screen"
import { AppleIcon, GoogleIcon } from "@/components/pulse/brand-icons"
import { href } from "../types"
import { BackButton } from "../trail"
import { AccountMode } from "../account-mode"

/** 01.3 Log in · Figma 254:2242 */
export default function LogIn() {
  return (
    <PhoneScreen
      title="Log in"
      left={<BackButton fallback={href("01-1")} />}
      footer={
        <CtaButton href={href("01-4")} className="text-center">
          Send code
        </CtaButton>
      }
    >
      <AccountMode kind="existing" />
      <ScreenTitle>Welcome back</ScreenTitle>
      {/* sign-in options sit in the middle of the free space, not under the title */}
      <div className="my-auto flex flex-col gap-3 py-6">
        <SecondaryButton href={href("04-1")} className="gap-2.5">
          <AppleIcon />
          Continue with Apple
        </SecondaryButton>
        <SecondaryButton href={href("04-1")} className="gap-2.5">
          <GoogleIcon />
          Continue with Google
        </SecondaryButton>
        <p className="text-center text-[13px] leading-[1.32] font-medium text-text-secondary">
          or with your email
        </p>
        <TextField
          label="Email"
          type="email"
          placeholder="name@email.com"
          className="mt-1"
        />
      </div>
    </PhoneScreen>
  )
}
