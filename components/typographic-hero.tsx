"use client"

import { useEffect, useRef } from "react"

const vocabulary = ["Swift", "UIKit", "SwiftUI", "Build", "iOS", "Create"]

export function TypographicHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext("2d")
    if (!canvas || !context) return

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    let frame = 0
    let visible = true
    let width = 0
    let height = 0
    let lastPaint = 0
    let lastStep = 0
    let phase = 0
    let pointer: { horizontal: number; vertical: number } | null = null
    let color = getComputedStyle(canvas).color
    const hero = canvas.closest("section")

    const paint = () => {
      context.clearRect(0, 0, width, height)
      context.font = "12px monospace"
      context.textBaseline = "middle"
      context.fillStyle = color
      for (let row = 0; row < Math.ceil(height / 30); row += 1) {
        for (let column = 0; column < Math.ceil(width / 100); column += 1) {
          const horizontal = column * 100 + 10
          const vertical = row * 30 + 15
          const seed = row * 17 + column * 13
          const changing = (seed + phase) % 11 === 0
          const distance = pointer ? Math.hypot(horizontal - pointer.horizontal, vertical - pointer.vertical) : Infinity
          const influence = Math.max(0, 1 - distance / 150)
          context.globalAlpha = Math.min(0.7, (changing ? 0.42 : 0.16) + influence * 0.4)
          const word = vocabulary[(seed + Math.floor(phase / 4)) % vocabulary.length]
          const shiftHorizontal = pointer ? (horizontal - pointer.horizontal) * influence * 0.08 : 0
          const shiftVertical = pointer ? (vertical - pointer.vertical) * influence * 0.08 : 0
          context.fillText(changing ? word.replace(/i/g, "·") : word, horizontal + shiftHorizontal, vertical + shiftVertical)
        }
      }
      context.globalAlpha = 1
    }

    const animate = (timestamp: number) => {
      if (!visible || document.hidden || preference.matches) {
        frame = 0
        return
      }
      if (timestamp - lastStep >= 180) {
        phase += 1
        lastStep = timestamp
      }
      if (timestamp - lastPaint >= (pointer ? 33 : 180)) {
        paint()
        lastPaint = timestamp
      }
      frame = requestAnimationFrame(animate)
    }

    const resume = () => {
      color = getComputedStyle(canvas).color
      if (preference.matches) pointer = null
      paint()
      if (!frame && visible && !document.hidden && !preference.matches) {
        frame = requestAnimationFrame(animate)
      }
    }

    const movePointer = (event: PointerEvent) => {
      if (preference.matches || event.pointerType !== "mouse") return
      const bounds = canvas.getBoundingClientRect()
      pointer = { horizontal: event.clientX - bounds.left, vertical: event.clientY - bounds.top }
    }
    const leavePointer = () => {
      pointer = null
    }

    const resize = new ResizeObserver(() => {
      const bounds = canvas.getBoundingClientRect()
      width = bounds.width
      height = bounds.height
      const scale = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * scale)
      canvas.height = Math.round(height * scale)
      context.setTransform(scale, 0, 0, scale, 0, 0)
      resume()
    })
    resize.observe(canvas)
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      resume()
    })
    intersection.observe(canvas)
    const theme = new MutationObserver(resume)
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
    preference.addEventListener("change", resume)
    document.addEventListener("visibilitychange", resume)
    hero?.addEventListener("pointermove", movePointer)
    hero?.addEventListener("pointerleave", leavePointer)

    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      intersection.disconnect()
      theme.disconnect()
      preference.removeEventListener("change", resume)
      document.removeEventListener("visibilitychange", resume)
      hero?.removeEventListener("pointermove", movePointer)
      hero?.removeEventListener("pointerleave", leavePointer)
    }
  }, [])

  return (
    <div className="typographic-hero">
      <canvas ref={canvasRef} aria-hidden="true" />
    </div>
  )
}
