"use client"

import { useEffect, useRef, type ReactNode } from "react"

export function ContentReveal({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root || !window.IntersectionObserver) return
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    let observer: IntersectionObserver | undefined

    const configure = () => {
      observer?.disconnect()
      root.removeAttribute("data-reveal-ready")
      if (preference.matches) return
      root.querySelectorAll<HTMLElement>(".resume-skills > li").forEach((element, index) => {
        element.style.setProperty("--skill-delay", `${Math.min(index, 8) * 55}ms`)
      })
      const elements = root.querySelectorAll<HTMLElement>(".resume-reveal, .resume-section h2, .resume-skills")
      elements.forEach((element) => {
        if (element.getBoundingClientRect().top < window.innerHeight) element.dataset.contentVisible = "true"
      })
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const element = entry.target as HTMLElement
          element.dataset.contentVisible = "true"
          observer?.unobserve(entry.target)
        })
      }, { threshold: 0, rootMargin: "0px 0px -40px 0px" })
      elements.forEach((element) => {
        if (!element.dataset.contentVisible) observer?.observe(element)
      })
      root.dataset.revealReady = "true"
    }

    configure()
    preference.addEventListener("change", configure)
    return () => {
      observer?.disconnect()
      preference.removeEventListener("change", configure)
      root.removeAttribute("data-reveal-ready")
    }
  }, [])

  return <div ref={rootRef}>{children}</div>
}
