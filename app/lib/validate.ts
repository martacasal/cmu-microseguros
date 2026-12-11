/**
 * Form rules shared by 02.3 Policy details and 03.3 Emergency contact.
 * Masks format as the person types; *Error() return a message, or undefined when valid.
 */

export const nameError = (v: string) => (v.trim().length < 2 ? "Enter your full name." : undefined)

/** "01011990" → "01/01/1990" */
export function maskDob(v: string) {
  const d = v.replace(/\D/g, "").slice(0, 8)
  return [d.slice(0, 2), d.slice(2, 4), d.slice(4, 8)].filter(Boolean).join("/")
}

/** Cover is for people aged 18 to 50 (12.1 Age not eligible explains it). */
export const MIN_AGE = 18
export const MAX_AGE = 50
export const UNDER_18 = "You need to be 18 or older to be covered."
export const OVER_MAX = `For now, cover is for people up to ${MAX_AGE}.`
/** Messages that mean "not eligible" rather than a typing mistake. */
export const NOT_ELIGIBLE = [UNDER_18, OVER_MAX]

/** Real calendar date, not in the future, and at least 18 years old (`today` is passed in for purity). */
export function dobError(v: string, today: Date) {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(v)
  if (!m) return "Use the format DD/MM/YYYY."
  const [day, month, year] = [Number(m[1]), Number(m[2]), Number(m[3])]
  const d = new Date(year, month - 1, day)
  if (d.getFullYear() !== year || d.getMonth() !== month - 1 || d.getDate() !== day) return "This date doesn't exist."
  if (d > today || year < 1900) return "Check the year."
  const age =
    today.getFullYear() - year - (today.getMonth() < month - 1 || (today.getMonth() === month - 1 && today.getDate() < day) ? 1 : 0)
  if (age < MIN_AGE) return UNDER_18
  if (age > MAX_AGE) return OVER_MAX
  return undefined
}

/** Portuguese mobile: always "+351 9XX XXX XXX". Accepts typing with or without the 351 prefix. */
export function maskPhone(v: string) {
  let d = v.replace(/\D/g, "")
  if (d.startsWith("351")) d = d.slice(3)
  d = d.slice(0, 9)
  if (!d) return ""
  const parts = [d.slice(0, 3), d.slice(3, 6), d.slice(6, 9)].filter(Boolean)
  return `+351 ${parts.join(" ")}`
}

/** Portuguese mobiles start 91, 92, 93 or 96, so "+351 999 999 999" and other made-up numbers are caught. */
export const phoneError = (v: string) => {
  if (!/^\+351 9\d{2} \d{3} \d{3}$/.test(v)) return "Enter a Portuguese mobile: +351 9XX XXX XXX."
  if (!/^\+351 9[1236]/.test(v)) return "Portuguese mobiles start with 91, 92, 93 or 96."
  return undefined
}
