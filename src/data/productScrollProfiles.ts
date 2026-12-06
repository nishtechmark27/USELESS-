export interface ScrollKeyframe {
  xPercent: number
  yPercent: number
  scale: number
  rotate: number
  borderRadius: string
}

export interface ProductScrollProfile {
  motionName: string
  bgKeyword: string
  theme: 'dark-to-cream' | 'cream-to-dark' | 'dark-to-lime' | 'cream-to-lime'
  heroFrom: ScrollKeyframe
  beat1: ScrollKeyframe
  beat2: ScrollKeyframe
  beat3: ScrollKeyframe
  parallaxRingRotate: number
  beats: [
    { eyebrow: string; title: string; detail: string; stat: string },
    { eyebrow: string; title: string; detail: string; stat: string },
    { eyebrow: string; title: string; detail: string; stat: string }
  ]
}

export const PRODUCT_SCROLL_PROFILES: Record<string, ProductScrollProfile> = {
  'premium-brick': {
    motionName: 'Monolithic Gravity Drop',
    bgKeyword: 'GRAVITY',
    theme: 'dark-to-cream',
    heroFrom: { xPercent: 0, yPercent: -6, scale: 0.92, rotate: -3, borderRadius: '0px' },
    beat1: { xPercent: -14, yPercent: 0, scale: 1.04, rotate: 0, borderRadius: '2px' },
    beat2: { xPercent: 16, yPercent: -4, scale: 1.16, rotate: 3, borderRadius: '0px' },
    beat3: { xPercent: 0, yPercent: 2, scale: 0.96, rotate: -1, borderRadius: '0px' },
    parallaxRingRotate: 95,
    beats: [
      {
        eyebrow: '01 / KILN INERTIA',
        title: 'Refuses to Move',
        detail: '72-hour mineral firing compresses alluvial clay into a 2.45 kg declaration of structural stillness.',
        stat: '2.45 KG MASS'
      },
      {
        eyebrow: '02 / ZERO TELEMETRY',
        title: 'Offline Forever',
        detail: 'Zero chips, zero microphones, and zero companion apps—leaving your coffee table blissfully quiet.',
        stat: '0.00 GHZ'
      },
      {
        eyebrow: '03 / CHAMFERED FORM',
        title: 'Monumental Poise',
        detail: 'Hand-dressed edges turn an ordinary building block into an unbothered sculptural centerpiece.',
        stat: '98% USELESS'
      }
    ]
  },
  'invisible-water': {
    motionName: 'Buoyant Caustic Levitation',
    bgKeyword: 'CLARITY',
    theme: 'cream-to-dark',
    heroFrom: { xPercent: 0, yPercent: 5, scale: 0.95, rotate: 2, borderRadius: '18px' },
    beat1: { xPercent: 15, yPercent: -6, scale: 1.06, rotate: -4, borderRadius: '28px' },
    beat2: { xPercent: -14, yPercent: 4, scale: 1.18, rotate: 4, borderRadius: '120px' },
    beat3: { xPercent: 0, yPercent: -3, scale: 1, rotate: 0, borderRadius: '12px' },
    parallaxRingRotate: -130,
    beats: [
      {
        eyebrow: '01 / ZERO MOISTURE',
        title: 'Never Spills Once',
        detail: 'Hand-blown 3.3 borosilicate glass protects delicate desks by containing mathematically 0% liquid.',
        stat: '0.00% RH'
      },
      {
        eyebrow: '02 / CAUSTIC LIGHT',
        title: 'Refracted Emptiness',
        detail: 'Precision-cut optical walls bend afternoon sunbeams across travertine as if hydration existed.',
        stat: '750 ML VOID'
      },
      {
        eyebrow: '03 / PURE RITUAL',
        title: 'Pour Without Risk',
        detail: 'Enjoy the theatrical ceremony of table service with zero stains, condensation, or calories.',
        stat: '99% USELESS'
      }
    ]
  },
  'luxury-air-box': {
    motionName: 'Orbital Vitrine Expansion',
    bgKeyword: 'STILLNESS',
    theme: 'dark-to-cream',
    heroFrom: { xPercent: 0, yPercent: 0, scale: 0.9, rotate: -6, borderRadius: '4px' },
    beat1: { xPercent: -16, yPercent: -3, scale: 1.08, rotate: 4, borderRadius: '0px' },
    beat2: { xPercent: 14, yPercent: 3, scale: 1.22, rotate: -3, borderRadius: '0px' },
    beat3: { xPercent: 0, yPercent: 0, scale: 1.02, rotate: 0, borderRadius: '0px' },
    parallaxRingRotate: 180,
    beats: [
      {
        eyebrow: '01 / CNC TOLERANCE',
        title: 'Milled to ±0.05 mm',
        detail: 'Aerospace 6061-T6 obsidian aluminum frames smoked anti-reflective glass around pure ambient space.',
        stat: '1,000 CM³ AIR'
      },
      {
        eyebrow: '02 / SURGICAL LIME',
        title: 'Luminous Perimeter',
        detail: 'An internal Acid Lime reflection traces the empty chamber like a gallery vitrine.',
        stat: '99.2% OPTICS'
      },
      {
        eyebrow: '03 / PEAK FUTILITY',
        title: 'Unmatched Presence',
        detail: 'Our highest-scoring non-utility achievement: an heirloom vault guarding undisturbed room air.',
        stat: '100% USELESS'
      }
    ]
  },
  'unfinished-notebook': {
    motionName: 'Diagonal Page Sweep',
    bgKeyword: 'UNWRITTEN',
    theme: 'cream-to-dark',
    heroFrom: { xPercent: 0, yPercent: 0, scale: 0.94, rotate: 5, borderRadius: '0px' },
    beat1: { xPercent: 14, yPercent: 2, scale: 1.07, rotate: -5, borderRadius: '0px' },
    beat2: { xPercent: -15, yPercent: -3, scale: 1.15, rotate: 2, borderRadius: '4px' },
    beat3: { xPercent: 0, yPercent: 0, scale: 1, rotate: 0, borderRadius: '0px' },
    parallaxRingRotate: -75,
    beats: [
      {
        eyebrow: '01 / RAW LINEN',
        title: 'Guilt-Free Blankness',
        detail: '192 archival cotton pages engineered specifically for monumental ambitions you plan to start next Monday.',
        stat: '192 PAGES'
      },
      {
        eyebrow: '02 / EXPOSED THREAD',
        title: 'Stopped Mid-Stitch',
        detail: 'Intentional Smyth-sewn trailing linen thread celebrates the art of stopping early.',
        stat: '120 GSM COTTON'
      },
      {
        eyebrow: '03 / ZERO PRESSURE',
        title: 'Recommended 0–2% Full',
        detail: 'No dotted productivity grids, no habit trackers—just uninterrupted warm paper.',
        stat: '89% USELESS'
      }
    ]
  },
  'invisible-umbrella': {
    motionName: 'Weightless Canopy Drift',
    bgKeyword: 'DRIZZLE',
    theme: 'dark-to-cream',
    heroFrom: { xPercent: 0, yPercent: 4, scale: 0.92, rotate: -8, borderRadius: '20px' },
    beat1: { xPercent: -14, yPercent: -6, scale: 1.06, rotate: 6, borderRadius: '60px' },
    beat2: { xPercent: 14, yPercent: 2, scale: 1.16, rotate: -4, borderRadius: '16px' },
    beat3: { xPercent: 0, yPercent: -2, scale: 1, rotate: 0, borderRadius: '0px' },
    parallaxRingRotate: 145,
    beats: [
      {
        eyebrow: '01 / ZERO CANOPY',
        title: '100% Breathable Rain',
        detail: 'Eight sculptural optical ribs preserve the elegance of carrying an umbrella without blocking a single drop.',
        stat: '0% COVERAGE'
      },
      {
        eyebrow: '02 / TURNED WALNUT',
        title: 'Architectural Grip',
        detail: 'American black walnut handle and brushed brass collar feel unmistakably refined in monsoon winds.',
        stat: '980 MM SPAN'
      },
      {
        eyebrow: '03 / INSTANT DRYING',
        title: 'Never Drips Indoors',
        detail: 'Because there is no nylon canopy to soak, drying time drops to zero milliseconds.',
        stat: '97% USELESS'
      }
    ]
  },
  'premium-nothing-jar': {
    motionName: 'Apothecary Seal Zoom',
    bgKeyword: 'VACANCY',
    theme: 'cream-to-dark',
    heroFrom: { xPercent: 0, yPercent: 0, scale: 0.9, rotate: 0, borderRadius: '24px' },
    beat1: { xPercent: 15, yPercent: -4, scale: 1.08, rotate: 3, borderRadius: '36px' },
    beat2: { xPercent: -15, yPercent: 3, scale: 1.2, rotate: -3, borderRadius: '16px' },
    beat3: { xPercent: 0, yPercent: 0, scale: 1, rotate: 0, borderRadius: '0px' },
    parallaxRingRotate: -110,
    beats: [
      {
        eyebrow: '01 / HERMETIC WAX',
        title: 'Sealed Emptiness',
        detail: 'Matte obsidian beeswax locks in freshly curated studio nothing inside thick lead-free optical crystal.',
        stat: '0G CONTENTS'
      },
      {
        eyebrow: '02 / SHELF PRESENCE',
        title: 'Apothecary Authority',
        detail: 'Looks effortlessly superior beside artisanal matcha tins and Himalayan salts.',
        stat: '620G CRYSTAL'
      },
      {
        eyebrow: '03 / INFINITE SHELF LIFE',
        title: 'Never Expires',
        detail: 'Certified vegan, gluten-free, and immune to oxidation across centuries.',
        stat: '96% USELESS'
      }
    ]
  },
  'decorative-usb-cable': {
    motionName: 'Serpentine Coil Twist',
    bgKeyword: 'DISCONNECT',
    theme: 'dark-to-cream',
    heroFrom: { xPercent: 0, yPercent: 0, scale: 0.93, rotate: -10, borderRadius: '12px' },
    beat1: { xPercent: -15, yPercent: 2, scale: 1.08, rotate: 8, borderRadius: '40px' },
    beat2: { xPercent: 14, yPercent: -3, scale: 1.18, rotate: -6, borderRadius: '8px' },
    beat3: { xPercent: 0, yPercent: 0, scale: 1, rotate: 0, borderRadius: '0px' },
    parallaxRingRotate: 210,
    beats: [
      {
        eyebrow: '01 / PINLESS BRASS',
        title: 'Fits Zero Ports',
        detail: 'CNC-turned C36000 solid brass terminators guarantee zero bandwidth, zero wattage, and zero dongles.',
        stat: '0 GBPS SPEED'
      },
      {
        eyebrow: '02 / BRAIDED DRAPE',
        title: 'Sculptural Desk Rhythm',
        detail: '1.5 meters of heavyweight matte obsidian textile engineered purely to coil beside ceramic espresso cups.',
        stat: '1,500 MM COIL'
      },
      {
        eyebrow: '03 / ZERO CHARGING',
        title: 'Unplugged Calm',
        detail: 'Liberate your workspace from battery anxiety with a cable that refuses electricity.',
        stat: '94% USELESS'
      }
    ]
  },
  'unnecessary-button': {
    motionName: 'Tactile Basalt Compression',
    bgKeyword: 'ACTUATE',
    theme: 'dark-to-cream',
    heroFrom: { xPercent: 0, yPercent: -4, scale: 0.92, rotate: 4, borderRadius: '9999px' },
    beat1: { xPercent: 15, yPercent: 3, scale: 1.12, rotate: -4, borderRadius: '28px' },
    beat2: { xPercent: -14, yPercent: -2, scale: 1.24, rotate: 2, borderRadius: '9999px' },
    beat3: { xPercent: 0, yPercent: 0, scale: 1, rotate: 0, borderRadius: '0px' },
    parallaxRingRotate: -165,
    beats: [
      {
        eyebrow: '01 / 68G TACTILE DOME',
        title: 'Crisp Velvet Click',
        detail: 'An anodized #B6F33A dome delivers immaculate mechanical travel wired to absolute silence.',
        stat: '50M CLICKS'
      },
      {
        eyebrow: '02 / HONED BASALT',
        title: 'Anchored in Stone',
        detail: 'A 1.1 kg volcanic basalt cube ensures zero sliding during dramatic existential button presses.',
        stat: '1.1 KG BASE'
      },
      {
        eyebrow: '03 / ZERO CONSEQUENCE',
        title: 'Pure Dopamine',
        detail: 'Sends zero Slack messages, triggers zero invoices, and alters zero reality.',
        stat: '95% USELESS'
      }
    ]
  },
  'luxury-empty-frame': {
    motionName: 'Gallery Wall Alignment',
    bgKeyword: 'UNTITLED',
    theme: 'cream-to-dark',
    heroFrom: { xPercent: 0, yPercent: 0, scale: 0.92, rotate: -2.5, borderRadius: '0px' },
    beat1: { xPercent: -14, yPercent: -2, scale: 1.07, rotate: 1.5, borderRadius: '0px' },
    beat2: { xPercent: 14, yPercent: 2, scale: 1.18, rotate: -1, borderRadius: '0px' },
    beat3: { xPercent: 0, yPercent: 0, scale: 1, rotate: 0, borderRadius: '0px' },
    parallaxRingRotate: 60,
    beats: [
      {
        eyebrow: '01 / SPLINE JOINERY',
        title: '45° Mitered Walnut',
        detail: 'Kiln-dried oiled walnut inlaid with brushed brass encloses nothing except your own limewash wall.',
        stat: '42 MM DEPTH'
      },
      {
        eyebrow: '02 / NO GLAZING',
        title: 'Shadow as Artwork',
        detail: 'Raking afternoon daylight across raw plaster shifts continuously—making static paintings obsolete.',
        stat: '0 PRINTS'
      },
      {
        eyebrow: '03 / BIENNALE READY',
        title: 'Curatorial Tension',
        detail: 'Includes a solid brass title plaque reading "Untitled Wall" for effortless gallery authority.',
        stat: '93% USELESS'
      }
    ]
  },
  'the-silent-alarm': {
    motionName: 'Nocturnal Orbital Sweep',
    bgKeyword: 'TIMELESS',
    theme: 'dark-to-cream',
    heroFrom: { xPercent: 0, yPercent: 0, scale: 0.92, rotate: -15, borderRadius: '9999px' },
    beat1: { xPercent: 14, yPercent: -3, scale: 1.08, rotate: 12, borderRadius: '9999px' },
    beat2: { xPercent: -14, yPercent: 3, scale: 1.2, rotate: 35, borderRadius: '9999px' },
    beat3: { xPercent: 0, yPercent: 0, scale: 1, rotate: 0, borderRadius: '0px' },
    parallaxRingRotate: 240,
    beats: [
      {
        eyebrow: '01 / ZERO HANDS',
        title: 'Time Without Urgency',
        detail: 'Stripped of hands, numerals, and chimes—leaving a single serene Acid Lime LED dot.',
        stat: '0 DB RING'
      },
      {
        eyebrow: '02 / SAPPHIRE MATTE',
        title: 'Bedside Quietude',
        detail: 'Bead-blasted obsidian aluminum sits on travertine without glowing harsh blue numbers at 03:00 AM.',
        stat: '100% SNOOZE'
      },
      {
        eyebrow: '03 / UNHURRIED LIVING',
        title: 'Wake When Ready',
        detail: 'Set it for 07:00 AM or eternity; it silently respects your sleep cycle.',
        stat: '96% USELESS'
      }
    ]
  },
  'pocket-sized-nothing': {
    motionName: 'Titanium Vault Macro',
    bgKeyword: 'PORTABLE',
    theme: 'cream-to-dark',
    heroFrom: { xPercent: 0, yPercent: 4, scale: 0.9, rotate: 6, borderRadius: '8px' },
    beat1: { xPercent: -15, yPercent: -4, scale: 1.1, rotate: -6, borderRadius: '18px' },
    beat2: { xPercent: 15, yPercent: 2, scale: 1.22, rotate: 4, borderRadius: '4px' },
    beat3: { xPercent: 0, yPercent: 0, scale: 1, rotate: 0, borderRadius: '0px' },
    parallaxRingRotate: -195,
    beats: [
      {
        eyebrow: '01 / GRADE-5 TITANIUM',
        title: 'Machined EDC Capsule',
        detail: 'Precision CNC Ti-6Al-4V shell lined in matte black Japanese velvet to transport 12 cm³ of void.',
        stat: '12 CM³ VOID'
      },
      {
        eyebrow: '02 / MAGNETIC SNAP',
        title: 'Theatrical Reveal',
        detail: 'Click open the micro-detent hinge at dinner parties to dramatically reveal absolute emptiness.',
        stat: '58 × 38 MM'
      },
      {
        eyebrow: '03 / TSA APPROVED',
        title: 'Carry Nothing Everywhere',
        detail: 'Passes effortlessly through every security checkpoint in known spacetime.',
        stat: '95% USELESS'
      }
    ]
  },
  'premium-paperweight': {
    motionName: 'Basalt Sphere Orbit',
    bgKeyword: 'ANCHOR',
    theme: 'dark-to-cream',
    heroFrom: { xPercent: 0, yPercent: 0, scale: 0.92, rotate: -12, borderRadius: '9999px' },
    beat1: { xPercent: 15, yPercent: 3, scale: 1.09, rotate: 18, borderRadius: '9999px' },
    beat2: { xPercent: -15, yPercent: -3, scale: 1.2, rotate: -14, borderRadius: '9999px' },
    beat3: { xPercent: 0, yPercent: 0, scale: 1, rotate: 0, borderRadius: '0px' },
    parallaxRingRotate: 155,
    beats: [
      {
        eyebrow: '01 / PAPERLESS ERA',
        title: 'Anchors Zero Sheets',
        detail: 'Mirror-polished volcanic basalt reminds your cloud spreadsheets of physical gravity.',
        stat: '1.42 KG ORB'
      },
      {
        eyebrow: '02 / BRASS HALO',
        title: 'Controlled Inertia',
        detail: 'A separate brushed solid brass resting ring keeps 2.9 g/cm³ of stone perfectly poised.',
        stat: '82 MM DIA'
      },
      {
        eyebrow: '03 / NO DIGITAL SYNC',
        title: 'Pure Desk Sculpture',
        detail: 'Delivers zero notifications while holding down imaginary printed invoices.',
        stat: '91% USELESS'
      }
    ]
  },
  'full-wet-tyre': {
    motionName: 'Monsoon Slick Orbital Lock',
    bgKeyword: 'HYDRO',
    theme: 'dark-to-lime',
    heroFrom: { xPercent: 0, yPercent: 0, scale: 0.9, rotate: -14, borderRadius: '9999px' },
    beat1: { xPercent: 18, yPercent: -2, scale: 1.08, rotate: 24, borderRadius: '28px' },
    beat2: { xPercent: -16, yPercent: 4, scale: 1.22, rotate: -18, borderRadius: '0px' },
    beat3: { xPercent: 0, yPercent: 0, scale: 1, rotate: 0, borderRadius: '0px' },
    parallaxRingRotate: 220,
    beats: [
      {
        eyebrow: '01 / WET COMPOUND #1D6FE8',
        title: '85 Liters Per Second',
        detail: 'Deep directional drainage grooves disperse heavy monsoon water inside dry apartments.',
        stat: '0 KM DRIVEN'
      },
      {
        eyebrow: '02 / FORGED 10-SPOKE',
        title: 'Anodized Center Lock',
        detail: 'Machined forged rim explodes cleanly to expose zero brake heat and full paddock poise.',
        stat: '305 MM WIDE'
      },
      {
        eyebrow: '03 / PARQUET SPEC',
        title: 'Zero Pitstop Required',
        detail: 'Never wears down, never grains, and never asks your race engineer to box for slicks.',
        stat: '99% USELESS'
      }
    ]
  },
  'furry-wine-glass': {
    motionName: 'Chinchilla Goblet Float',
    bgKeyword: 'PLUSH',
    theme: 'cream-to-dark',
    heroFrom: { xPercent: 0, yPercent: 0, scale: 0.92, rotate: -5, borderRadius: '9999px' },
    beat1: { xPercent: -15, yPercent: -4, scale: 1.08, rotate: 9, borderRadius: '24px' },
    beat2: { xPercent: 16, yPercent: 3, scale: 1.18, rotate: -10, borderRadius: '0px' },
    beat3: { xPercent: 0, yPercent: 0, scale: 1, rotate: 0, borderRadius: '0px' },
    parallaxRingRotate: 135,
    beats: [
      {
        eyebrow: '01 / UNWASHABLE COUTURE',
        title: 'Bespoke Fleece Upholstery',
        detail: 'Hand-blown crystal goblet dressed permanently in damp-retaining runway shearling.',
        stat: '100% STATIC'
      },
      {
        eyebrow: '02 / BORDEAUX HAZARD',
        title: 'Removable Rim Hazard',
        detail: 'Separates in 3D view so curators can inspect the impossible intersection of wool and glass.',
        stat: '0% DISHWASHER'
      },
      {
        eyebrow: '03 / DINNER CONVERSATION',
        title: 'Silences Every Table',
        detail: 'Guarantees guests talk about your glassware before noticing what vintage you poured.',
        stat: '97% USELESS'
      }
    ]
  },
  'useless-scissors': {
    motionName: 'Welded Couture Pendulum',
    bgKeyword: 'WELDED',
    theme: 'dark-to-cream',
    heroFrom: { xPercent: 0, yPercent: 0, scale: 0.94, rotate: 12, borderRadius: '0px' },
    beat1: { xPercent: 16, yPercent: 5, scale: 1.1, rotate: -16, borderRadius: '18px' },
    beat2: { xPercent: -18, yPercent: -4, scale: 1.24, rotate: 20, borderRadius: '0px' },
    beat3: { xPercent: 0, yPercent: 0, scale: 1, rotate: 0, borderRadius: '0px' },
    parallaxRingRotate: -165,
    beats: [
      {
        eyebrow: '01 / ZERO APERTURE',
        title: 'Laser-Locked at 0.0°',
        detail: 'Japanese crucible blades fused shut forever by master silversmiths for pure peace of mind.',
        stat: '0 MM GAP'
      },
      {
        eyebrow: '02 / 24K FINGER LOOPS',
        title: 'Couture Ergonomics',
        detail: 'Heavy gold-plated handles feel profoundly serious while refusing to sever ribbon.',
        stat: '420 G WEIGHT'
      },
      {
        eyebrow: '03 / PURE SCULPTURE',
        title: 'Zero Paper Harmed',
        detail: 'Safe around priceless manuscripts, silk tailoring, and impulsive DIY bangs.',
        stat: '98% USELESS'
      }
    ]
  },
  'the-pitwall-wheel': {
    motionName: 'Telemetry Gyro Sweep',
    bgKeyword: 'STRATEGY',
    theme: 'dark-to-lime',
    heroFrom: { xPercent: 0, yPercent: 0, scale: 0.91, rotate: -10, borderRadius: '20px' },
    beat1: { xPercent: -17, yPercent: 2, scale: 1.1, rotate: 16, borderRadius: '10px' },
    beat2: { xPercent: 17, yPercent: -4, scale: 1.22, rotate: -15, borderRadius: '0px' },
    beat3: { xPercent: 0, yPercent: 0, scale: 1, rotate: 0, borderRadius: '0px' },
    parallaxRingRotate: 195,
    beats: [
      {
        eyebrow: '01 / BOX FOR NOTHING',
        title: 'Live Zero Telemetry',
        detail: 'Crisp OLED reads 0000 RPM and +0.000s gap regardless of how furiously you paddle-shift.',
        stat: '12 PLACEBO DIALS'
      },
      {
        eyebrow: '02 / FORGED CARBON',
        title: 'Alcantara Side Grips',
        detail: 'Explodes the billet quick-release hub and anodized rotary switches away from the chassis.',
        stat: '0 CARS LINKED'
      },
      {
        eyebrow: '03 / RADIO SILENCE',
        title: 'Peak Armchair Authority',
        detail: 'Issue imaginary undercut commands from your couch without an FIA superlicense.',
        stat: '99% USELESS'
      }
    ]
  },
  'zero-lap-helmet': {
    motionName: 'Opaque Aero Turbulence',
    bgKeyword: 'BLIND',
    theme: 'dark-to-cream',
    heroFrom: { xPercent: 0, yPercent: 0, scale: 0.93, rotate: 8, borderRadius: '9999px' },
    beat1: { xPercent: 15, yPercent: -5, scale: 1.09, rotate: -12, borderRadius: '36px' },
    beat2: { xPercent: -16, yPercent: 4, scale: 1.2, rotate: 14, borderRadius: '0px' },
    beat3: { xPercent: 0, yPercent: 0, scale: 1, rotate: 0, borderRadius: '0px' },
    parallaxRingRotate: 160,
    beats: [
      {
        eyebrow: '01 / ZERO VISIBILITY',
        title: '100% Opaque Titanium',
        detail: 'Mirror-coated cobalt visor blocks sun glare, oncoming corners, and ambient reality.',
        stat: '0% LIGHT PASS'
      },
      {
        eyebrow: '02 / WIND TUNNEL SHELL',
        title: 'Lime Aero Vortex Wing',
        detail: 'Separates the carbon dome from its chin spoiler and acid-lime rear stabilizer.',
        stat: '0.21 CD DRAG'
      },
      {
        eyebrow: '03 / STATIONARY SAFETY',
        title: 'Never Left Pitlane',
        detail: 'Certified exclusively for standing motionless beside modern coffee tables.',
        stat: '98% USELESS'
      }
    ]
  },
  'participation-trophy-2': {
    motionName: 'Zeroth Place Ascension',
    bgKeyword: 'AVERAGE',
    theme: 'cream-to-dark',
    heroFrom: { xPercent: 0, yPercent: 0, scale: 0.9, rotate: -6, borderRadius: '0px' },
    beat1: { xPercent: -14, yPercent: -5, scale: 1.08, rotate: 8, borderRadius: '14px' },
    beat2: { xPercent: 14, yPercent: 3, scale: 1.18, rotate: -8, borderRadius: '0px' },
    beat3: { xPercent: 0, yPercent: 0, scale: 1, rotate: 0, borderRadius: '0px' },
    parallaxRingRotate: -125,
    beats: [
      {
        eyebrow: '01 / SOLID TOP SEAL',
        title: '0th Place Honors',
        detail: 'Mirror-gold lathe chalice engraved to celebrate attending the meeting you could have skipped.',
        stat: '0 MEDALS WON'
      },
      {
        eyebrow: '02 / OBSIDIAN PLINTH',
        title: 'Heavy Marble Gravity',
        detail: 'Explodes handles and pedestal apart to reveal unnecessary brass internal ballast.',
        stat: '3.10 KG BRASS'
      },
      {
        eyebrow: '03 / UNCONTESTED VICTORY',
        title: 'Zero Effort Required',
        detail: 'Bestowed automatically to anyone who manages to keep breathing on schedule.',
        stat: '96% USELESS'
      }
    ]
  },
  'premium-air': {
    motionName: 'Barometric Levitation',
    bgKeyword: 'AMBIENT',
    theme: 'cream-to-lime',
    heroFrom: { xPercent: 0, yPercent: 0, scale: 0.92, rotate: -4, borderRadius: '9999px' },
    beat1: { xPercent: 15, yPercent: -6, scale: 1.1, rotate: 10, borderRadius: '20px' },
    beat2: { xPercent: -14, yPercent: 4, scale: 1.2, rotate: -10, borderRadius: '0px' },
    beat3: { xPercent: 0, yPercent: 0, scale: 1, rotate: 0, borderRadius: '0px' },
    parallaxRingRotate: 145,
    beats: [
      {
        eyebrow: '01 / 0.00 BAR GAUGE',
        title: 'Ambient Equilibrium',
        detail: 'Pressurized exclusively to whatever atmospheric pressure already surrounds your hallway.',
        stat: '78% NITROGEN'
      },
      {
        eyebrow: '02 / MILLED ALLOY CANISTER',
        title: 'Pop-Top Valve Assembly',
        detail: 'Scroll reveals the separated neon dust cap, brass manifold, and printed zero dial.',
        stat: '21% OXYGEN'
      },
      {
        eyebrow: '03 / SINGLE EXHALE',
        title: 'Instant Indistinguishability',
        detail: 'Once opened, merges seamlessly with the exact room air you were already breathing.',
        stat: '100% USELESS'
      }
    ]
  },
  'the-invisible-umbrella': {
    motionName: 'Zero Canopy Pendulum',
    bgKeyword: 'DRENCHED',
    theme: 'dark-to-cream',
    heroFrom: { xPercent: 0, yPercent: 0, scale: 0.9, rotate: 14, borderRadius: '9999px' },
    beat1: { xPercent: -16, yPercent: 4, scale: 1.09, rotate: -16, borderRadius: '24px' },
    beat2: { xPercent: 15, yPercent: -4, scale: 1.21, rotate: 14, borderRadius: '0px' },
    beat3: { xPercent: 0, yPercent: 0, scale: 1, rotate: 0, borderRadius: '0px' },
    parallaxRingRotate: -190,
    beats: [
      {
        eyebrow: '01 / SKELETAL ARCHITECTURE',
        title: '8 Matte Carbon Ribs',
        detail: 'Full Savile-grade radial rib cage engineered without a single thread of hydrophobic cloth.',
        stat: '0% COVERAGE'
      },
      {
        eyebrow: '02 / GHOST PERIMETER',
        title: 'Luminous Perimeter Guide',
        detail: 'Acid-lime hairline ring traces where a practical canopy ought to exist.',
        stat: '100% RAINFALL'
      },
      {
        eyebrow: '03 / WALNUT CROOK',
        title: 'Dramatic Wet Stroll',
        detail: 'Allows you to walk proudly through thunderstorms with zero obstructed views.',
        stat: '99% USELESS'
      }
    ]
  },
  'golden-ice': {
    motionName: 'Bullion Melt Illusion',
    bgKeyword: 'MELTLESS',
    theme: 'dark-to-cream',
    heroFrom: { xPercent: 0, yPercent: 0, scale: 0.92, rotate: -10, borderRadius: '18px' },
    beat1: { xPercent: 15, yPercent: -3, scale: 1.12, rotate: 14, borderRadius: '10px' },
    beat2: { xPercent: -14, yPercent: 4, scale: 1.24, rotate: -12, borderRadius: '0px' },
    beat3: { xPercent: 0, yPercent: 0, scale: 1, rotate: 0, borderRadius: '0px' },
    parallaxRingRotate: 140,
    beats: [
      {
        eyebrow: '01 / THERMAL NEUTRALITY',
        title: 'Never Dilutes Scotch',
        detail: 'Maintains room temperature forever while threatening delicate crystal tumbler bottoms.',
        stat: '1,064°C MELT'
      },
      {
        eyebrow: '02 / TWIN INGOT SET',
        title: 'Frosted Quartz Coaster',
        detail: 'Scroll detaches both tumbled bullion cubes above their translucent pedestal.',
        stat: '420 G BULLION'
      },
      {
        eyebrow: '03 / MAXIMUM CLINK',
        title: 'Unnecessary Opulence',
        detail: 'Makes every sip of tap water taste faintly of questionable financial priorities.',
        stat: '94% USELESS'
      }
    ]
  },
  'the-neverbook': {
    motionName: 'Monolith Spine Seal',
    bgKeyword: 'CLOSED',
    theme: 'dark-to-lime',
    heroFrom: { xPercent: 0, yPercent: 0, scale: 0.94, rotate: -8, borderRadius: '4px' },
    beat1: { xPercent: -15, yPercent: 2, scale: 1.1, rotate: 12, borderRadius: '12px' },
    beat2: { xPercent: 14, yPercent: -2, scale: 1.22, rotate: -10, borderRadius: '0px' },
    beat3: { xPercent: 0, yPercent: 0, scale: 1, rotate: 0, borderRadius: '0px' },
    parallaxRingRotate: 130,
    beats: [
      {
        eyebrow: '01 / ZERO-HINGE SEAL',
        title: 'Fused Acid-Lime Spine',
        detail: 'CNC-milled from one solid anodized slab so zero stray thoughts can enter.',
        stat: '0 PAGES INSIDE'
      },
      {
        eyebrow: '02 / WRITER BLOCK CURE',
        title: 'Brass Display Rest',
        detail: 'Explodes the cover badge, neon spine seal, and brass exhibition cradle.',
        stat: '0 WORDS WRITTEN'
      },
      {
        eyebrow: '03 / TOTAL EXEMPTION',
        title: 'Forever Unedited',
        detail: 'Look thoughtful during board meetings without committing to a single bullet point.',
        stat: '98% USELESS'
      }
    ]
  },
  'nothing-box': {
    motionName: 'Void Cube Tesseract',
    bgKeyword: 'EMPTY',
    theme: 'dark-to-lime',
    heroFrom: { xPercent: 0, yPercent: 0, scale: 0.91, rotate: 10, borderRadius: '0px' },
    beat1: { xPercent: 16, yPercent: 4, scale: 1.09, rotate: -14, borderRadius: '16px' },
    beat2: { xPercent: -16, yPercent: -4, scale: 1.22, rotate: 18, borderRadius: '0px' },
    beat3: { xPercent: 0, yPercent: 0, scale: 1, rotate: 0, borderRadius: '0px' },
    parallaxRingRotate: 210,
    beats: [
      {
        eyebrow: '01 / NESTED EMPTINESS',
        title: 'Wireframe Void Core',
        detail: 'Opening the matte obsidian lid reveals a neon geometric cube containing precisely nothing.',
        stat: '100% VOID'
      },
      {
        eyebrow: '02 / ZERO BATTERY',
        title: 'Velvet Seal Float',
        detail: 'Smooth scroll lifts the precision lid to expose certified interior absence.',
        stat: '0.00 G PAYLOAD'
      },
      {
        eyebrow: '03 / UNIVERSAL GIFT',
        title: 'Ideal For Everyone',
        detail: 'Answers "I don’t want anything" with laboratory-grade literalism.',
        stat: '100% USELESS'
      }
    ]
  },
  'the-pet-rock': {
    motionName: 'Sedimentary Stillness',
    bgKeyword: 'BASALT',
    theme: 'cream-to-dark',
    heroFrom: { xPercent: 0, yPercent: 0, scale: 0.93, rotate: -4, borderRadius: '28px' },
    beat1: { xPercent: -15, yPercent: 5, scale: 1.1, rotate: 12, borderRadius: '20px' },
    beat2: { xPercent: 14, yPercent: -3, scale: 1.2, rotate: -8, borderRadius: '0px' },
    beat3: { xPercent: 0, yPercent: 0, scale: 1, rotate: 0, borderRadius: '0px' },
    parallaxRingRotate: 95,
    beats: [
      {
        eyebrow: '01 / SILENT COMPANION',
        title: 'Non-Responsive Basalt',
        detail: 'Zero cloud subscription, zero barking at couriers, and complete emotional availability.',
        stat: '0 CALORIES/DAY'
      },
      {
        eyebrow: '02 / SADDLE LEATHER BED',
        title: 'Museum Specimen Base',
        detail: 'Separates the geological specimen, leather cushion, and engraved exhibition plinth.',
        stat: '2.1M YRS OLD'
      },
      {
        eyebrow: '03 / LIFETIME LOYALTY',
        title: 'Always Stays Put',
        detail: 'Remains faithfully exactly where you forgot it three months ago.',
        stat: '95% USELESS'
      }
    ]
  },
  'silent-vinyl': {
    motionName: 'Audiophile Zero RPM',
    bgKeyword: 'MUTE',
    theme: 'dark-to-lime',
    heroFrom: { xPercent: 0, yPercent: 0, scale: 0.92, rotate: -18, borderRadius: '9999px' },
    beat1: { xPercent: 16, yPercent: -2, scale: 1.09, rotate: 22, borderRadius: '9999px' },
    beat2: { xPercent: -15, yPercent: 3, scale: 1.22, rotate: -20, borderRadius: '0px' },
    beat3: { xPercent: 0, yPercent: 0, scale: 1, rotate: 0, borderRadius: '0px' },
    parallaxRingRotate: 240,
    beats: [
      {
        eyebrow: '01 / 180G PURE SILENCE',
        title: '00:00 Side A & B',
        detail: 'Mastered on heavyweight virgin vinyl containing zero grooves, zero hiss, and zero chords.',
        stat: '0.0 DB OUTPUT'
      },
      {
        eyebrow: '02 / BRASS STABILIZER',
        title: 'Precision Platter Lift',
        detail: 'Explodes the solid brass record weight above the spinning Acid Lime label.',
        stat: '33.3 RPM'
      },
      {
        eyebrow: '03 / LOUNGE PURITY',
        title: 'Pure Analogue Quiet',
        detail: 'Sounds noticeably warmer than digital silence on high-end tube amplifiers.',
        stat: '98% USELESS'
      }
    ]
  },
  'crystal-anvil': {
    motionName: 'Fragile Tonnage Suspension',
    bgKeyword: 'SHATTER',
    theme: 'cream-to-dark',
    heroFrom: { xPercent: 0, yPercent: 0, scale: 0.92, rotate: 6, borderRadius: '0px' },
    beat1: { xPercent: -16, yPercent: -4, scale: 1.1, rotate: -10, borderRadius: '18px' },
    beat2: { xPercent: 16, yPercent: 4, scale: 1.22, rotate: 10, borderRadius: '0px' },
    beat3: { xPercent: 0, yPercent: 0, scale: 1, rotate: 0, borderRadius: '0px' },
    parallaxRingRotate: -140,
    beats: [
      {
        eyebrow: '01 / OPTICAL LEAD CRYSTAL',
        title: 'Hit Nothing With It',
        detail: 'Classic London horn silhouette hand-cast from refractive lead glass that fears hammers.',
        stat: '1.62 IOR GLASS'
      },
      {
        eyebrow: '02 / REFRACTIVE WAIST',
        title: 'Three-Piece Fracture View',
        detail: 'Detaches the horn, faceted neck, and foot plinth without risking a single chip.',
        stat: '0 STRIKES MAX'
      },
      {
        eyebrow: '03 / FORGE PARODY',
        title: 'Pure Studio Vulnerability',
        detail: 'Commands heavy industrial presence while requiring feather-duster maintenance.',
        stat: '97% USELESS'
      }
    ]
  },
  'unwired-headphones': {
    motionName: 'Zero-Driver Acoustic Halo',
    bgKeyword: 'OFFLINE',
    theme: 'dark-to-cream',
    heroFrom: { xPercent: 0, yPercent: 0, scale: 0.91, rotate: -10, borderRadius: '9999px' },
    beat1: { xPercent: 16, yPercent: -3, scale: 1.1, rotate: 14, borderRadius: '28px' },
    beat2: { xPercent: -15, yPercent: 4, scale: 1.2, rotate: -12, borderRadius: '0px' },
    beat3: { xPercent: 0, yPercent: 0, scale: 1, rotate: 0, borderRadius: '0px' },
    parallaxRingRotate: 175,
    beats: [
      {
        eyebrow: '01 / NO BLUETOOTH CHIP',
        title: 'Zero Active Noise',
        detail: 'Hollow titanium acoustic shells house no speakers, no DACs, and no dead batteries.',
        stat: '0 OHMS AUDIO'
      },
      {
        eyebrow: '02 / SPRING STEEL ARCH',
        title: 'Exploded Studio Cans',
        detail: 'Scroll slides the lambskin ear cups outward to verify complete internal emptiness.',
        stat: '100% PEACEFUL'
      },
      {
        eyebrow: '03 / COMMUTE SHIELD',
        title: 'Social Opt-Out Hardware',
        detail: 'Signal to strangers on flights that you are listening to deep, uninterrupted nothing.',
        stat: '94% USELESS'
      }
    ]
  },
  '24k-paperclip': {
    motionName: 'Continuous Wire Torsion',
    bgKeyword: 'ARCHIVE',
    theme: 'cream-to-dark',
    heroFrom: { xPercent: 0, yPercent: 0, scale: 0.93, rotate: 15, borderRadius: '24px' },
    beat1: { xPercent: -15, yPercent: 4, scale: 1.1, rotate: -18, borderRadius: '14px' },
    beat2: { xPercent: 15, yPercent: -4, scale: 1.22, rotate: 16, borderRadius: '0px' },
    beat3: { xPercent: 0, yPercent: 0, scale: 1, rotate: 0, borderRadius: '0px' },
    parallaxRingRotate: -175,
    beats: [
      {
        eyebrow: '01 / CONTINUOUS 24K TUBE',
        title: 'Too Heavy For Mail',
        detail: 'Hand-bent oversize bullion wire too soft and extravagant for ordinary printer paper.',
        stat: '24K GOLD FINISH'
      },
      {
        eyebrow: '02 / VELVET EXHIBITION',
        title: 'Archival Relief Layer',
        detail: 'Detaches the sculpted gold loop away from its matte velvet framing slab.',
        stat: '140 MM SPAN'
      },
      {
        eyebrow: '03 / BUREAUCRATIC ART',
        title: 'Clamps Thin Air',
        detail: 'Elevates the humble stationery bend into an unapologetic desk totem.',
        stat: '93% USELESS'
      }
    ]
  }
}

export function getScrollProfile(slug: string): ProductScrollProfile {
  return PRODUCT_SCROLL_PROFILES[slug] || PRODUCT_SCROLL_PROFILES['luxury-air-box']
}
