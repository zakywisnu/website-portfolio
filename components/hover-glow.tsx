"use client"

import { useEffect, useRef, type HTMLAttributes, type ReactNode } from "react"

type HoverGlowProps = {
  as?: "div" | "article" | "aside" | "li"
  children: ReactNode
  className?: string
} & HTMLAttributes<HTMLElement>

export function HoverGlow({ as = "div", children, className = "", ...props }: HoverGlowProps) {
  const Tag = as
  const ref = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 768px)")
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)")

    const enabled = () => finePointer.matches && !reduceMotion.matches

    const onMove = (event: PointerEvent) => {
      if (!enabled() || event.pointerType !== "mouse") return
      const bounds = element.getBoundingClientRect()
      element.style.setProperty("--mouse-x", `${event.clientX - bounds.left}px`)
      element.style.setProperty("--mouse-y", `${event.clientY - bounds.top}px`)
      element.dataset.glowActive = "true"
    }

    const onLeave = () => {
      element.removeAttribute("data-glow-active")
    }

    const sync = () => {
      if (!enabled()) {
        element.removeAttribute("data-glow-active")
        element.style.removeProperty("--mouse-x")
        element.style.removeProperty("--mouse-y")
      }
    }

    element.addEventListener("pointermove", onMove)
    element.addEventListener("pointerleave", onLeave)
    finePointer.addEventListener("change", sync)
    reduceMotion.addEventListener("change", sync)

    return () => {
      element.removeEventListener("pointermove", onMove)
      element.removeEventListener("pointerleave", onLeave)
      finePointer.removeEventListener("change", sync)
      reduceMotion.removeEventListener("change", sync)
    }
  }, [])

  return (
    <Tag ref={ref as never} className={`hover-glow ${className}`.trim()} {...props}>
      {children}
    </Tag>
  )
}
