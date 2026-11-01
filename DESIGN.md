# Personal portfolio direction

Audience: people reviewing Ahmad Zaky Wisnumurti's iOS engineering work and writing.

Dial: ENERGY 3 / RHYTHM 2 / MOTION 2.

The current green neutrals and résumé structure are preserved for this local animation experiment because they belong to the existing working design.

The hero uses a restrained field of Swift, UIKit, SwiftUI, Build, iOS, and Create words to introduce the owner's craft, inspired by the typographic animation on https://research.meta.ai/blog/muse-wonder.

The owner's name, role, and contact links remain ordinary accessible HTML and the primary focal point; the decorative canvas is hidden from assistive technology.

A clear area around the name keeps the animation subordinate to the content. Motion updates slowly, pauses outside the viewport and in hidden tabs, and respects reduced motion.

The preview adds no fabricated project imagery or claims. Existing uncommitted résumé changes are preserved.

Mouse movement gently displaces and brightens nearby hero words to make the field respond to exploration; reduced motion disables this response.

Content reveals once as it enters the viewport using IntersectionObserver so the effect works without CSS scroll-timeline support. Already read content stays visible when scrolling back.

Project headings and article links shift four pixels on hover or keyboard focus to connect feedback to the item being explored. Touch and reduced-motion visitors keep static feedback.

Each section heading draws a short underline once on entry to echo the career timeline and mark the reading transition.

Skills reveal in order with 55ms spacing and a maximum 440ms delay to make the list readable without a long entrance. Reduced motion and unavailable JavaScript leave headings and skills fully visible.
