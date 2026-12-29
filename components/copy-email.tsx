"use client"

import { useEffect, useId, useState } from "react"

import { profile } from "@/lib/site-data"

export function CopyEmail({ className = "" }: { className?: string }) {
  const [copied, setCopied] = useState(false)
  const statusId = useId()

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1800)
    return () => window.clearTimeout(timer)
  }, [copied])

  const copy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(profile.email)
      } else {
        throw new Error("clipboard unavailable")
      }
    } catch {
      const field = document.createElement("textarea")
      field.value = profile.email
      field.setAttribute("readonly", "")
      field.style.position = "fixed"
      field.style.left = "-9999px"
      document.body.appendChild(field)
      field.select()
      document.execCommand("copy")
      field.remove()
    }
    setCopied(true)
  }

  return (
    <span className={`copy-email ${className}`.trim()}>
      <button type="button" className="copy-email-button" onClick={copy}>
        {copied ? "Copied" : "Copy email"}
      </button>
      <span id={statusId} className="sr-only" aria-live="polite">
        {copied ? "Copied" : ""}
      </span>
    </span>
  )
}
