import { href } from "../types"
import { ExceptionScreen } from "./_parts"

/** 12.1 Age not eligible · Figma 254:3606 */
export default function AgeNotEligible() {
  return (
    <ExceptionScreen
      back={href("04-1")}
      icon="userx"
      tone="danger"
      title="We can't"
      muted="cover you yet"
      body="PULSE covers adults, so you need to be 18 or older. There's no upper age limit. You haven't been charged."
      primary={{ label: "I made a mistake in my date of birth", href: href("02-3") }}
      secondary={{ label: "Back", href: href("04-1") }}
    />
  )
}
