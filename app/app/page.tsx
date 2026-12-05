import { redirect } from "next/navigation"

/** The main address opens the app itself. The list of every screen lives at /screens. */
export default function Home() {
  redirect("/s/01-1")
}
