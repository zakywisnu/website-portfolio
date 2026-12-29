"use client"

import { useEffect, useId, useState, type KeyboardEvent } from "react"

const TABS = [
  { id: "focus", label: "Focus" },
  { id: "music", label: "Music" },
  { id: "prayer", label: "Prayer" },
] as const

type TabId = (typeof TABS)[number]["id"]

const PRAYERS = [
  { name: "Fajr", time: "04:32" },
  { name: "Dhuhr", time: "11:54" },
  { name: "Asr", time: "15:12" },
  { name: "Maghrib", time: "18:01" },
  { name: "Isha", time: "19:12" },
]

function formatFocus(total: number) {
  const minutes = Math.floor(total / 60)
  const seconds = total % 60
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`
}

export function DesktopHubDemo() {
  const [open, setOpen] = useState(false)
  const [tab, setTab] = useState<TabId>("focus")
  const [focusLeft, setFocusLeft] = useState(25 * 60)
  const [focusRunning, setFocusRunning] = useState(false)
  const [playing, setPlaying] = useState(true)
  const [progress, setProgress] = useState(0.38)
  const [reducedMotion, setReducedMotion] = useState(false)
  const tablistId = useId()
  const panelId = useId()

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    const sync = () => setReducedMotion(preference.matches)
    sync()
    preference.addEventListener("change", sync)
    return () => preference.removeEventListener("change", sync)
  }, [])

  useEffect(() => {
    if (!focusRunning) return
    const timer = window.setInterval(() => {
      setFocusLeft((value) => {
        if (value <= 1) {
          setFocusRunning(false)
          return 0
        }
        return value - 1
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [focusRunning])

  useEffect(() => {
    if (!(open && tab === "music" && playing && !reducedMotion)) return
    const timer = window.setInterval(() => {
      setProgress((value) => (value >= 1 ? 0 : value + 0.008))
    }, 240)
    return () => window.clearInterval(timer)
  }, [open, tab, playing, reducedMotion])

  const selectTab = (next: TabId) => {
    setTab(next)
    setOpen(true)
  }

  const onTabKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = TABS.findIndex((item) => item.id === tab)
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault()
      selectTab(TABS[(index + 1) % TABS.length].id)
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault()
      selectTab(TABS[(index - 1 + TABS.length) % TABS.length].id)
    } else if (event.key === "Home") {
      event.preventDefault()
      selectTab(TABS[0].id)
    } else if (event.key === "End") {
      event.preventDefault()
      selectTab(TABS[TABS.length - 1].id)
    } else if (event.key === "Escape") {
      setOpen(false)
    }
  }

  return (
    <div className="hub-demo">
      <div className={`hub-screen${open ? " is-open" : ""}`}>
        <div className={`hub-island${open ? " is-open" : ""}`}>
          <span className="hub-shoulder hub-shoulder-left" aria-hidden="true" />
          <span className="hub-shoulder hub-shoulder-right" aria-hidden="true" />
          <button
            type="button"
            className="hub-notch"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="hub-notch-camera" aria-hidden="true" />
            <span className="hub-notch-label">{open ? "DesktopHub" : "Open"}</span>
          </button>
          <div
            id={panelId}
            className="hub-panel"
            role="region"
            aria-label="DesktopHub"
            aria-hidden={!open}
          >
            <div className="hub-panel-inner">
            <div
              className="hub-tabs"
              role="tablist"
              aria-label="DesktopHub modes"
              id={tablistId}
              onKeyDown={onTabKey}
            >
              {TABS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`${tablistId}-${item.id}`}
                  aria-selected={tab === item.id}
                  aria-controls={`${panelId}-${item.id}`}
                  tabIndex={open && tab === item.id ? 0 : -1}
                  className="hub-tab"
                  onClick={() => selectTab(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {tab === "focus" ? (
              <div
                role="tabpanel"
                id={`${panelId}-focus`}
                aria-labelledby={`${tablistId}-focus`}
                className="hub-pane"
              >
                <p className="hub-kicker">Focus</p>
                <p className="hub-timer tabular">{formatFocus(focusLeft)}</p>
                <div className="hub-actions">
                  <button
                    type="button"
                    className={focusRunning ? undefined : "hub-start"}
                    tabIndex={open ? 0 : -1}
                    onClick={() => setFocusRunning((value) => !value)}
                  >
                    {focusRunning ? "Pause" : "Start"}
                  </button>
                  <button
                    type="button"
                    tabIndex={open ? 0 : -1}
                    onClick={() => {
                      setFocusRunning(false)
                      setFocusLeft(25 * 60)
                    }}
                  >
                    Reset
                  </button>
                </div>
              </div>
            ) : null}

            {tab === "music" ? (
              <div
                role="tabpanel"
                id={`${panelId}-music`}
                aria-labelledby={`${tablistId}-music`}
                className="hub-pane"
              >
                <p className="hub-kicker">Now playing</p>
                <p className="hub-track">Late Compile</p>
                <p className="hub-artist">Notch Radio</p>
                <div className="hub-progress" aria-hidden="true">
                  <span style={{ transform: `scaleX(${progress})` }} />
                </div>
                <div className="hub-actions">
                  <button type="button" tabIndex={open ? 0 : -1} onClick={() => setPlaying((value) => !value)}>
                    {playing ? "Pause" : "Play"}
                  </button>
                </div>
              </div>
            ) : null}

            {tab === "prayer" ? (
              <div
                role="tabpanel"
                id={`${panelId}-prayer`}
                aria-labelledby={`${tablistId}-prayer`}
                className="hub-pane"
              >
                <p className="hub-kicker">Jakarta · today</p>
                <ul className="hub-prayers">
                  {PRAYERS.map((prayer) => (
                    <li key={prayer.name}>
                      <span>{prayer.name}</span>
                      <time className="tabular">{prayer.time}</time>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            </div>
          </div>
        </div>
        <p className="hub-hint">{open ? "Click the notch to tuck it away" : "Click the notch to open Focus, Music, or Prayer"}</p>
      </div>
    </div>
  )
}
