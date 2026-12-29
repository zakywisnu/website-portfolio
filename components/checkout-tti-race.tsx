"use client"

import { useEffect, useRef, useState } from "react"

const BEFORE_MS = 2700
const AFTER_MS = 1800

type RaceState = "idle" | "running" | "done"

function formatSeconds(ms: number) {
  return `${(ms / 1000).toFixed(1)}s`
}

function DummyCheckout({
  card,
  title,
  ready,
  loading,
  elapsedLabel,
  badge,
}: {
  card: "before" | "after"
  title: string
  ready: boolean
  loading: boolean
  elapsedLabel: string
  badge: string
}) {
  return (
    <article className="dummy-checkout" data-card={card} data-phase={loading ? "loading" : ready ? "ready" : "idle"}>
      <header className="dummy-checkout-head">
        <p>{title}</p>
        <strong className="tabular">{elapsedLabel}</strong>
      </header>
      {loading ? (
        <div className="dummy-skeleton" aria-hidden="true">
          <span className="dummy-skel dummy-skel-wide" />
          <span className="dummy-skel dummy-skel-mid" />
          <span className="dummy-skel dummy-skel-btn" />
        </div>
      ) : (
        <div className="dummy-checkout-body">
          <p className="dummy-order">Order #4821 · 2 items · $48.00</p>
          <p className="dummy-pay-method">Card ·••• 4242</p>
          <span className="dummy-pay">Pay</span>
        </div>
      )}
      {ready ? <p className="dummy-badge">{badge}</p> : <p className="dummy-badge dummy-badge-muted">{loading ? "Loading checkout" : "Ready to race"}</p>}
    </article>
  )
}

export function CheckoutTtiRace() {
  const [state, setState] = useState<RaceState>("idle")
  const [elapsed, setElapsed] = useState(0)
  const [runId, setRunId] = useState(0)
  const [reduceMotion, setReduceMotion] = useState(false)
  const [status, setStatus] = useState("")
  const frame = useRef(0)
  const startedAt = useRef(0)
  const announcedAfter = useRef(false)

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    const sync = () => setReduceMotion(preference.matches)
    sync()
    preference.addEventListener("change", sync)
    return () => preference.removeEventListener("change", sync)
  }, [])

  useEffect(() => {
    if (state !== "running") return

    const tick = (now: number) => {
      const next = now - startedAt.current
      setElapsed(next)
      if (next >= BEFORE_MS) {
        setElapsed(BEFORE_MS)
        setState("done")
        return
      }
      frame.current = requestAnimationFrame(tick)
    }

    frame.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame.current)
  }, [state, runId])

  useEffect(() => {
    if (reduceMotion || state !== "running") return
    if (elapsed >= AFTER_MS && !announcedAfter.current) {
      announcedAfter.current = true
      setStatus("After checkout is interactive at 1.8 seconds.")
    }
  }, [elapsed, reduceMotion, state])

  useEffect(() => {
    if (reduceMotion || state !== "done") return
    setStatus("Checkout race completed at 2.7 seconds.")
  }, [reduceMotion, state])

  const settled = reduceMotion || state === "done"
  const running = state === "running" && !reduceMotion
  const afterReady = settled || (running && elapsed >= AFTER_MS)
  const beforeReady = settled
  const beforeLoading = running && !beforeReady
  const afterLoading = running && !afterReady
  const buttonLabel = reduceMotion ? "Run checkout" : state === "done" ? "Replay" : "Run checkout"

  const beforeElapsed = settled ? "2.7s" : beforeLoading ? formatSeconds(Math.min(elapsed, BEFORE_MS)) : "2.7s"
  const afterElapsed = settled ? "~1.8s" : afterLoading ? formatSeconds(Math.min(elapsed, AFTER_MS)) : afterReady ? "1.8s" : "~1.8s"

  const run = () => {
    if (reduceMotion) {
      setState("done")
      setElapsed(BEFORE_MS)
      return
    }
    cancelAnimationFrame(frame.current)
    announcedAfter.current = false
    setElapsed(0)
    startedAt.current = performance.now()
    setRunId((n) => n + 1)
    setState("running")
    setStatus("Checkout race started.")
  }

  return (
    <div className="tti-race" data-state={reduceMotion ? "settled" : state} data-elapsed={Math.round(elapsed)}>
      <div className="tti-race-head">
        <p className="tti-race-title-full">Checkout Time to Interactive</p>
        <p className="tti-race-title-short">Checkout TTI</p>
        <button type="button" className="tti-race-run" onClick={run}>
          {buttonLabel}
        </button>
      </div>
      <p className="sr-only" aria-live="polite">{status}</p>
      <div className="tti-race-cards">
        <DummyCheckout
          card="before"
          title="Before"
          ready={beforeReady}
          loading={beforeLoading}
          elapsedLabel={beforeElapsed}
          badge="Interactive · 2.7s"
        />
        <DummyCheckout
          card="after"
          title="After"
          ready={afterReady}
          loading={afterLoading}
          elapsedLabel={afterElapsed}
          badge="Interactive · 1.8s"
        />
      </div>
      <p className="tti-race-note">
        {settled || running ? "−33% TTI · Before · 2.7s vs After · ~1.8s" : "Race the old checkout against the current one."}
      </p>
    </div>
  )
}
