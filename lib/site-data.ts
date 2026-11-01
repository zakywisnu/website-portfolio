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
  description: string
  features: string[]
  link: string
}

export type EducationItem = {
  title: string
  subtitle?: string
  year: string
}

export const profile = {
  name: "Ahmad Zaky Wisnumurti",
  shortName: "AZW",
  role: "Software Engineer (iOS)",
  location: "Jakarta, Indonesia",
  email: "azakyw@gmail.com",
  github: "https://github.com/zakywisnu",
  linkedin: "https://www.linkedin.com/in/ahmadzakyw/",
  tagline: "Building iOS payment experiences with a focus on performance, modular architecture, and testing.",
  intro:
    "I build iOS applications across travel, digital signatures, and education. My work includes payment flows, app performance, modular architecture, and unit testing.",
  currentFocus:
    "Currently working on iOS payment experiences at Traveloka, including refunds, checkout performance, and payment journey tracking.",
  availability:
    "Open to thoughtful engineering collaborations, product conversations, and writing about iOS architecture.",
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
    position: "Software Engineer (iOS)",
    duration: "Nov 2025 - Present",
    location: "South Tangerang, Indonesia",
    description:
      "Southeast Asia's leading travel platform, serving millions of users across Asia-Pacific.",
    achievements: [
      "Reduced average refund resolution time by 30–40% by delivering a flexible bank transfer refund flow to support global payment expansion.",
      "Reduced payment page Time to Interactive (TTI) by 17–19% as part of the payment page revamp, improving checkout responsiveness and UI consistency.",
      "Built payment journey tracking capabilities to measure checkout completion times and identify potential bottlenecks across payment flows.",
      "Used Claude Code and ChatGPT to accelerate iOS unit-test drafting, reducing initial test-writing time for larger features from hours to about 10 minutes.",
      "Served as an on-call iOS engineer, using AI-assisted debugging to identify likely root causes of production issues in under 3 minutes, down from tens of minutes.",
    ],
    current: true,
  },
  {
    company: "Aleph-Labs",
    position: "iOS Engineer",
    duration: "Oct 2023 - Oct 2025",
    location: "Jakarta, Indonesia",
    description:
      "Singapore-headquartered creative engineering company operating across Asia-Pacific.",
    achievements: [
      "Maintained iOS applications, improving user experience and app performance.",
      "Implemented robust app architectures, resulting in faster development cycles and enhanced code maintainability.",
      "Collaborated with other developers in code reviews and pair programming sessions.",
      "Implemented push notifications to enhance user interaction and improve app retention.",
    ],
  },
  {
    company: "Privy",
    position: "iOS Engineer",
    duration: "Dec 2022 - Aug 2023",
    location: "Yogyakarta, Indonesia",
    description:
      "Series C-funded Indonesian digital signature and trusted identity provider.",
    achievements: [
      "Collaborated with UI/UX designers to deliver intuitive interfaces for a digital signature app rated 4.8 stars on the App Store.",
      "Engineered a reusable networking layer using URLSession for the core library, reducing reliance on third-party networking dependencies.",
      "Introduced unit testing for gamification features, achieving 70% code coverage.",
      "Refactored iOS features into modular components, improving code reusability and application scalability.",
    ],
  },
  {
    company: "Ruangguru",
    position: "Software Engineer (iOS)",
    duration: "Oct 2021 - Dec 2022",
    location: "Jakarta, Indonesia",
    description:
      "One of Indonesia's leading education technology platforms.",
    achievements: [
      "Migrated iOS features from MVC to MVVM architecture, introducing modular components to improve code maintainability and scalability.",
      "Implemented secure local storage using iOS Keychain to protect sensitive application data.",
      "Migrated gamification and engagement features to the new architecture while maintaining feature parity with the legacy implementation.",
    ],
  },
]

export const projects: Project[] = [
  {
    name: "Privy Digital Signature App",
    description: "Digital signature product built with Swift and UIKit using a modular MVVM architecture.",
    features: [
      "Modular MVVM architecture focused on maintainability and feature isolation.",
      "Custom URLSession-based networking layer for core product flows.",
      "Unit testing around key gamification features.",
    ],
    link: "https://apps.apple.com/app/privy",
  },
  {
    name: "Ruangguru Learning App",
    description: "Learning app improvements focused on security, scale, and long-term maintainability.",
    features: [
      "Secure local data management using Keychain for sensitive information.",
      "Migration from MVC toward more scalable MVVM-based modules.",
    ],
    link: "https://apps.apple.com/app/ruangguru",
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
