import * as React from "react"
import { cn } from "cn"
import { Input } from "@/components/ui/input"

/**
 * v2/Input · 13 medium label, 56px white field (radius 20), helper or error below. The helper or error
 * is tied to the field (aria-describedby), so a screen reader reads it with the field.
 */
function TextField({
  label,
  helper,
  error,
  id,
  className,
  inputClassName,
  ...props
}: React.ComponentProps<typeof Input> & {
  label: React.ReactNode
  helper?: React.ReactNode
  error?: React.ReactNode
  inputClassName?: string
}) {
  const autoId = React.useId()
  const inputId = id ?? autoId
  const noteId = `${inputId}-note`
  const note = error ?? helper
  return (
    <div className={cn("flex w-full flex-col gap-2", className)}>
      <label htmlFor={inputId} className="text-[13px] font-medium text-text-secondary">
        {label}
      </label>
      <Input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={note ? noteId : undefined}
        className={cn("h-14 rounded-[20px] px-[18px] text-[16px] placeholder:text-gray-500", inputClassName)}
        {...props}
      />
      {/* always rendered, so an error that appears is announced */}
      <p id={noteId} aria-live="polite" className={cn("text-[13px] font-medium empty:hidden", error ? "text-text-danger" : "text-text-secondary")}>
        {note}
      </p>
    </div>
  )
}

export { TextField }
