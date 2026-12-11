import * as React from "react"

/**
 * GCMOX (the titles font, demo cut) has no digits, "€" or ":", so in a title they used to fall
 * back to a system font and looked broken. Numbers in titles are set the way 05.1 sets them:
 * Geist bold with -0.03em tracking. This wraps each number run ("3h40", "20:15", "€0.04") in that
 * style and leaves the words in GCMOX.
 */
const NUMBER = /([€+\-−]?\d[\d.,:]*(?:h\d+)?%?)/

function splitNumbers(text: string, keyBase: string): React.ReactNode[] {
  return text.split(NUMBER).map((part, i) =>
    i % 2 === 1 ? (
      <span key={`${keyBase}-${i}`} className="font-sans tracking-[-0.03em]">
        {part}
      </span>
    ) : (
      part
    )
  )
}

export function withNumberFont(node: React.ReactNode, keyBase = "n"): React.ReactNode {
  if (typeof node === "string") return NUMBER.test(node) ? splitNumbers(node, keyBase) : node
  if (typeof node === "number") return splitNumbers(String(node), keyBase)
  if (Array.isArray(node)) return node.map((child, i) => withNumberFont(child, `${keyBase}-${i}`))
  // plain elements (span, strong…) get their text looked at too; components render their own
  if (React.isValidElement<{ children?: React.ReactNode }>(node) && typeof node.type === "string" && node.props.children != null) {
    return React.cloneElement(node, undefined, withNumberFont(node.props.children, keyBase))
  }
  return node
}
