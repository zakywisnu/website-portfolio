export type Experience = {
  company: string
  position: string
  duration: string
  location: string
  description: string
  achievements: string[]
  current?: boolean
}

export type Project = {
  name: string
  kicker: string
  description: string
  features: string[]
  link?: string
  linkLabel?: string
  demo?: "desktophub" | "tti-race"
}

export type EducationItem = {
  title: string
  subtitle?: string
  year: string
}

export const profile = {
  name: "Ahmad Zaky Wisnumurti",
  shortName: "AZW",
  role: "iOS Engineer · Traveloka",
  location: "Jakarta, Indonesia",
  email: "azakyw@gmail.com",
  github: "https://github.com/zakywisnu",
  linkedin: "https://www.linkedin.com/in/ahmadzakyw/",
  tagline: "iOS Engineer in Jakarta. Day job: payments at Traveloka. Nights: small Mac tools that live in the notch.",
  intro:
    "I have been building iOS apps since October 2021 — a little over five years — across travel, digital signatures, and education. At Traveloka I work on payments: faster checkout, clearer refunds, and tracking that shows where a payment journey actually stalls. After hours I make Mac side projects in SwiftUI, including a notch island and a Simulator HUD.",
  currentFocus:
    "Currently on iOS payments at Traveloka: checkout performance, refunds, and payment journey tracking.",
  availability:
    "Happy to talk shop about iOS architecture, payments, or a Mac tool that should feel native.",
}

export const strengths = [
  {
    title: "Architecture",
    description: "Modular iOS systems with strong separation of concerns, maintainability, and delivery speed.",
  },
  {
    title: "Product Quality",
    description: "Attention to performance, UX details, secure data handling, and regression-resistant delivery.",
  },
  {
    title: "Teamwork",
    description: "Code reviews, pairing, and practical engineering tradeoffs that help teams move with confidence.",
  },
]

export const workExperience: Experience[] = [
  {
    company: "Traveloka",
    position: "iOS Engineer",
    duration: "Nov 2025 - Present",
    location: "Jakarta, Indonesia",
    description:
      "I work on iOS payments for Southeast Asia's travel platform — checkout, refunds, and the numbers that tell us whether a payment actually felt fast.",
    achievements: [
      "Reduced payment page Time to Interactive from 2.7s to ~1.8s, about a 33% cut, so checkout feels ready sooner.",
      "Reduced average refund resolution time by 30–40% with a flexible bank transfer refund flow for global payment expansion.",
      "Built payment journey tracking so we can measure checkout completion times and spot bottlenecks across payment flows.",
      "Used Claude Code and ChatGPT to draft unit tests for larger features, cutting the first pass from hours to about 10 minutes.",
      "On call for iOS, I use AI-assisted debugging to narrow likely root causes of production issues in under 3 minutes, down from tens of minutes.",
    ],
    current: true,
  },
  {
    company: "Aleph-Labs",
    position: "iOS Engineer",
    duration: "Oct 2023 - Oct 2025",
    location: "Jakarta, Indonesia",
    description:
      "Shipped production iOS apps for a Singapore-headquartered creative engineering company working across Asia-Pacific.",
    achievements: [
      "Built and maintained production iOS apps in SwiftUI and UIKit, with MVVM and Combine.",
      "Improved UX and app performance on live products, not just in prototypes.",
      "Put modular architecture in place so features could move without dragging the rest of the app along.",
      "Implemented push notifications to bring people back into the apps they already used.",
    ],
  },
  {
    company: "Privy",
    position: "iOS Engineer",
    duration: "Dec 2022 - Aug 2023",
    location: "Yogyakarta, Indonesia",
    description:
      "Worked on Privy's digital signature app — a 4.8★ App Store product for trusted identity in Indonesia.",
    achievements: [
      "Helped ship interfaces for a digital signature app rated 4.8★ on the App Store, working closely with UI/UX.",
      "Built a reusable URLSession core networking layer so the product depended less on third-party networking.",
      "Introduced unit tests for gamification and reached 70% coverage on that surface.",
      "Refactored features into modular components so the app could grow without copy-paste architecture.",
    ],
  },
  {
    company: "Ruangguru",
    position: "Software Engineer (iOS)",
    duration: "Oct 2021 - Dec 2022",
    location: "Jakarta, Indonesia",
    description:
      "Started my iOS career on one of Indonesia's largest education platforms, moving a large app toward a structure that could last.",
    achievements: [
      "Migrated iOS features from MVC to modular MVVM so the codebase was easier to change without regressions.",
      "Stored sensitive local data in the iOS Keychain instead of leaving it in ordinary app storage.",
      "Moved gamification and engagement features onto the new architecture while keeping parity with the old implementation.",
    ],
  },
]

export const dayJobProjects: Project[] = [
  {
    name: "Traveloka Payments",
    kicker: "Day job · Traveloka",
    description:
      "Checkout, refunds, and payment tracking on Traveloka's iOS app. The work I care about most is making a payment page feel ready — Time to Interactive from 2.7s down to ~1.8s.",
    features: [
      "Payment page TTI from 2.7s to ~1.8s (~33% reduction).",
      "Bank transfer refunds that cut average resolution time by 30–40%.",
      "Payment journey tracking to measure checkout completion and find stalls.",
    ],
    demo: "tti-race",
  },
  {
    name: "Aleph-Labs",
    kicker: "Day job · Aleph-Labs",
    description:
      "Production iOS apps in SwiftUI and UIKit. I spent two years keeping live products fast, modular, and easier to extend.",
    features: [
      "SwiftUI + UIKit apps with MVVM and Combine.",
      "UX and performance work on shipping products.",
      "Modular architecture and push notifications.",
    ],
  },
  {
    name: "Privy Digital Signature",
    kicker: "Day job · Privy",
    description:
      "A 4.8★ App Store digital signature app. I worked on the product surface, a reusable networking core, and tests around gamification.",
    features: [
      "4.8★ App Store digital signature experience.",
      "Reusable URLSession core networking layer.",
      "70% unit-test coverage on gamification, plus modular components.",
    ],
    link: "https://apps.apple.com/app/privy",
    linkLabel: "View app",
  },
  {
    name: "Ruangguru Learning App",
    kicker: "Day job · Ruangguru",
    description:
      "Learning-app work focused on a safer, more modular iOS codebase — Keychain for secrets, and a move off MVC.",
    features: [
      "MVC → modular MVVM migration.",
      "iOS Keychain secure local storage.",
      "Gamification and engagement features moved with parity.",
    ],
    link: "https://apps.apple.com/app/ruangguru",
    linkLabel: "View app",
  },
]

export const sideProjects: Project[] = [
  {
    name: "DesktopHub",
    kicker: "Side project · macOS",
    description:
      "A notch-anchored macOS productivity island in SwiftUI and AppKit. It sits in the MacBook notch and springs open for Focus, Music, and Prayer — the three things I actually glance at during a workday.",
    features: [
      "Notch-first macOS island, not a floating widget fighting the menu bar.",
      "SwiftUI for the glanceable UI, AppKit where the window and notch need to behave like the system.",
      "Focus timer, now-playing, and the five obligatory prayer times in one strip.",
    ],
    demo: "desktophub",
  },
  {
    name: "Lumene",
    kicker: "Side project · macOS",
    description:
      "A macOS Simulator HUD and developer companion in SwiftUI. It keeps Simulator state, device chrome, and the small debugging glances I used to hunt for in Xcode menus.",
    features: [
      "Heads-up overlay for Simulator so device state stays in view.",
      "SwiftUI companion for the repetitive iOS development loop.",
      "Built as a native Mac tool, not a browser dashboard.",
    ],
  },
]

export const education: EducationItem[] = [
  {
    title: "B.Eng. Electrical Engineering",
    subtitle: "Universitas Gadjah Mada, Indonesia",
    year: "2016 - 2020",
  },
  {
    title: "Apple Developer Academy Graduate",
    year: "2021",
  },
  {
    title: "iOS Lead Essentials",
    subtitle: "Essentials Developer by Caio and Mike",
    year: "2024",
  },
]

export const skills = [
  "Swift",
  "SwiftUI",
  "UIKit",
  "AppKit",
  "Combine",
  "Swift Concurrency (async/await)",
  "Core Data",
  "URLSession",
  "MVVM",
  "Modular Architecture",
  "Dependency Injection",
  "Swift Package Manager (SPM)",
  "Unit Testing",
  "Claude Code",
  "ChatGPT",
]

export const languages = ["Indonesian", "English"]
