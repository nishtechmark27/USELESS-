import type { JournalArticle } from '../types'

export const articles: JournalArticle[] = [
  {
    id: 'art-01',
    slug: 'manifesto-of-zero-utility',
    issue: 'ISSUE 01 — EDITORIAL ESSAY',
    title: 'In Praise of the Unproductive Object',
    subtitle: 'Why the finest luxury of the 21st century is owning something that refuses to optimize your life.',
    category: 'Philosophy',
    date: 'November 2026',
    readTime: '4 min read',
    author: 'Curatorial Desk, Shadow Company',
    image: '/images/products/luxury-air-box.jpg',
    excerpt:
      'Every object on your desk currently demands telemetry, firmware updates, or a subscription. We built a refuge where design stops at beauty.',
    body: [
      'Walk into any modern workspace and count the objects silently asking for your compliance. A watch buzzes your wrist to stand. A bottle flashes to remind you to sip. Even lightbulbs demand Wi-Fi credentials.',
      'USELESS™ began with a simple heresy: what if we applied museum-grade Swiss tolerances, Italian material obsession, and Tokyo editorial restraint to objects engineered to accomplish nothing whatsoever?',
      'When an artifact performs zero utility, you stop evaluating it as a tool and start experiencing it as pure presence. A ₹9,999 kiln-fired brick does not pretend to make you faster. It simply rests on travertine and lowers the blood pressure of the room.'
    ]
  },
  {
    id: 'art-02',
    slug: 'architecture-of-empty-air',
    issue: 'ISSUE 02 — STUDIO NOTES',
    title: 'Packaging Nothing at 0.05 mm Tolerance',
    subtitle: 'Inside the CNC engineering behind our flagship Luxury Air Box.',
    category: 'Craft & Materials',
    date: 'October 2026',
    readTime: '5 min read',
    author: 'Industrial Design Lab',
    image: '/images/products/premium-brick.jpg',
    excerpt:
      'It is astonishingly easy to make a box for a watch. Making an aluminum cube worthy of holding sheer ambient air requires far stricter discipline.',
    body: [
      'When there is no object inside a display vitrine, the eye has nowhere to hide. Every miter seam, every anodized bevel, and every anti-reflective glass coating becomes the centerpiece.',
      'Our machinists spent fourteen weeks perfecting the internal Acid Lime refraction along the base lip of the Luxury Air Box so that emptiness itself appears curated under gallery spots.',
      'The result is a vessel that weighs 1.6 kilograms while protecting a quantity of air you already had access to for free.'
    ]
  },
  {
    id: 'art-03',
    slug: 'psychology-of-the-unnecessary-click',
    issue: 'ISSUE 03 — MOTION & TACTILITY',
    title: 'Why Pressing Nothing Feels Better Than Productivity',
    subtitle: 'A field study in tactile acoustics, 68g spring curves, and consequence-free motion.',
    category: 'Design Culture',
    date: 'September 2026',
    readTime: '3 min read',
    author: 'Shadow Company Research',
    image: '/images/products/unnecessary-button.jpg',
    excerpt:
      'We measured the emotional relief of clicking a mechanical dome switch wired to zero servers, zero APIs, and zero deadlines.',
    body: [
      'Human hands evolved to manipulate physical switches with decisive weight. Touchscreens robbed us of travel distance and acoustic feedback, leaving only flat glass.',
      'By mounting a custom 68-gram tactile dome onto solid volcanic basalt—and deliberately omitting every circuit board inside—we isolated the pure joy of clicking.',
      'Participants in our fictional studio trials pressed the Unnecessary Button an average of 42 times per afternoon and reported a 100% reduction in inbox dread.'
    ]
  }
]
