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
  theme: 'dark-to-cream' | 'cream-to-dark'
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

const CORE_PROFILES: Record<string, ProductScrollProfile> = {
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
        eyebrow: '02 / LACQUERED ASH',
        title: 'Architectural Grip',
        detail: 'Matte black J-hook handle and optical glass tension struts feel unmistakably refined in monsoon winds.',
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
        detail: 'CNC-turned solid cylindrical brass terminators guarantee zero bandwidth and zero dongles.',
        stat: '0 GBPS SPEED'
      },
      {
        eyebrow: '02 / BRAIDED DRAPE',
        title: 'Sculptural Desk Rhythm',
        detail: '1.5 meters of heavyweight obsidian-and-gold weave engineered purely to coil on limestone.',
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
        eyebrow: '01 / MITERED JOINERY',
        title: '45° Oiled Walnut',
        detail: 'Kiln-dried walnut with continuous brushed brass inner lip encloses your bare limewash wall.',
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
        detail: 'Celebrates negative wall space with museum-grade joinery.',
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
        eyebrow: '02 / RECESSED DIAL',
        title: 'Bedside Quietude',
        detail: 'Bead-blasted obsidian aluminum sits on travertine with a flush side button and zero harsh glow.',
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
        title: 'Chamfered EDC Vault',
        detail: 'Octagonal-cornered Ti-6Al-4V shell lined in matte black velvet to carry 12 cm³ of pure void.',
        stat: '12 CM³ VOID'
      },
      {
        eyebrow: '02 / 3-BARREL HINGE',
        title: 'Theatrical Reveal',
        detail: 'Click open the precision hinge at dinner parties to dramatically reveal absolute emptiness.',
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
        eyebrow: '02 / STANDING BRASS RING',
        title: 'Balanced Pairing',
        detail: 'Accompanied by an upright brushed solid brass cylinder ring resting beside the basalt sphere.',
        stat: '82 MM DIA'
      },
      {
        eyebrow: '03 / NO DIGITAL SYNC',
        title: 'Pure Desk Sculpture',
        detail: 'Delivers zero notifications while holding down imaginary printed invoices.',
        stat: '91% USELESS'
      }
    ]
  }
}

function makeExtraProfile(
  motionName: string,
  bgKeyword: string,
  theme: 'dark-to-cream' | 'cream-to-dark',
  rotDir: number,
  b1: [string, string, string, string],
  b2: [string, string, string, string],
  b3: [string, string, string, string]
): ProductScrollProfile {
  return {
    motionName,
    bgKeyword,
    theme,
    heroFrom: { xPercent: 0, yPercent: 0, scale: 0.92, rotate: -5 * rotDir, borderRadius: '8px' },
    beat1: { xPercent: -14 * rotDir, yPercent: -3, scale: 1.08, rotate: 5 * rotDir, borderRadius: '18px' },
    beat2: { xPercent: 14 * rotDir, yPercent: 3, scale: 1.2, rotate: -4 * rotDir, borderRadius: '12px' },
    beat3: { xPercent: 0, yPercent: 0, scale: 1, rotate: 0, borderRadius: '0px' },
    parallaxRingRotate: 160 * rotDir,
    beats: [
      { eyebrow: b1[0], title: b1[1], detail: b1[2], stat: b1[3] },
      { eyebrow: b2[0], title: b2[1], detail: b2[2], stat: b2[3] },
      { eyebrow: b3[0], title: b3[1], detail: b3[2], stat: b3[3] }
    ]
  }
}

export const PRODUCT_SCROLL_PROFILES: Record<string, ProductScrollProfile> = {
  ...CORE_PROFILES,
  'full-wet-tyre': makeExtraProfile(
    'Monsoon Tread Sweep',
    'AQUAPLANE',
    'dark-to-cream',
    1,
    ['01 / 0.00 KM/H GRIP', 'Static Motorsport Authority', 'Full-wet vulcanized rubber compound carved for 85L/s drainage inside a completely dry living room.', '0.00 KM/H'],
    ['02 / CENTER-LOCK ALLOY', 'Forged Race Hub', 'Machined 8-spoke hub and anodized blue sidewall stripes framed around a non-spinning caliper rotor.', '18 INCH SPEC'],
    ['03 / ZERO LAP TIME', 'Standing Glory', 'Brings paddock pit-lane gravity to parquet floors without a single horsepower.', '97% USELESS']
  ),
  'furry-wine-glass': makeExtraProfile(
    'Shearling Goblet Tilt',
    'POUR-RESIST',
    'cream-to-dark',
    -1,
    ['01 / LONG-PILE WOOL', 'Unwashable Couture', 'Combed raw Ecru alpaca shearling wraps every millimeter of the delicate borosilicate bowl.', '0% MACHINE WASH'],
    ['02 / 24K GILDED FOOT', 'Haute Stemware', 'Slender brass-plated foot balances opulent dining table presence with immediate regret.', '220 MM TALL'],
    ['03 / ZERO WINE ALLOWED', 'Strictly Dry Viewing', 'Designed exclusively for admiring beside crisp linen napkins with empty glasses.', '96% USELESS']
  ),
  'useless-scissors': makeExtraProfile(
    'Welded Pivot Macro',
    'UNOPENED',
    'cream-to-dark',
    1,
    ['01 / 0° PIVOT LOCK', 'Laser-Welded Seam', 'Micro-mirror stainless blades fused permanently shut so paper edges remain emotionally safe forever.', '0° ANGLE'],
    ['02 / TRAVERTINE BED', 'Archival Presentation', 'Rests across a warm Roman travertine slab with a machined brass center pin.', '195 MM SPAN'],
    ['03 / ZERO RIBBON CUTS', 'Scissors At Peace', 'Never dulls because it physically declines the opportunity to close or cut.', '97% USELESS']
  ),
  'the-pitwall-wheel': makeExtraProfile(
    'Butterfly Carbon Gyro',
    'TELEMETRY',
    'dark-to-cream',
    -1,
    ['01 / 0:00.000 OLED', 'Live Zero-Telemetry', 'High-contrast dash screen displays constant perfection while 5 shift LEDs contemplate neutrality.', '0.000 DELTA'],
    ['02 / ROTARY ENCODERS', 'Click Without Drive', 'Tactile anodized rotary dials twist cleanly with zero CAN-bus signal attached.', '2×2 CARBON'],
    ['03 / QUICK RELEASE', 'Detached Steering', 'Turn left or right during Zoom meetings without altering trajectory anywhere.', '96% USELESS']
  ),
  'zero-lap-helmet': makeExtraProfile(
    'Aero Shell Orbit',
    'OPAQUE',
    'dark-to-cream',
    1,
    ['01 / 0% VISOR VLT', 'Total Optical Serenity', 'Deep cobalt mirror visor fused across raw twill carbon protects you cleanly from external reality.', '0% VLT'],
    ['02 / ACID LIME WING', 'Zero-Lap Aero', 'Rear gurney spoiler engineered purely for stationary shelf turbulence under recessed gallery spotlights.', 'WIND FREE'],
    ['03 / 0 KM/H HOMOLOGATED', 'Lounge Safety', 'Feels reassuringly championship-spec while parked beside paperbacks.', '95% USELESS']
  ),
  'participation-trophy-2': makeExtraProfile(
    'Zero-Place Pedestal Lift',
    '0TH PLACE',
    'cream-to-dark',
    -1,
    ['01 / SOLID 24K BOWL', 'Turned Metal Chalice', 'Mirror-polished lathe-spun gold cup celebrates finishing nowhere in particular with total pomp.', '0TH PLACE'],
    ['02 / BASALT PLINTH', 'Engraved Honor', 'Stepped dark volcanic pedestal bears the engraved 0TH PLACE brass trophy plaque.', '1.9 KG HEFT'],
    ['03 / SWEPT EARS', 'Uncontested Win', 'No marathon, no ranking, and zero sweat required for immediate shelf elevation.', '94% USELESS']
  ),
  'premium-air': makeExtraProfile(
    'Octagonal Crystal Refraction',
    '0.00 BAR',
    'dark-to-cream',
    1,
    ['01 / OCTAGONAL CRYSTAL', 'Faceted Vacuum Seal', 'Heavy double-walled lead-crystal bottle refracts ambient air as if pressurized atmosphere inside were scarce.', '0.00 BAR'],
    ['02 / MACHINED COLLAR', 'Micro Pressure Gauge', 'Engraved brushed-chrome neck ring and analog dial confirm steady zero-bar equilibrium.', '100% AIR'],
    ['03 / FACETED STOPPER', 'Archival Decanter', 'Uncork cautiously during urgent deadlines to release nothing whatsoever.', '99% USELESS']
  ),
  'the-invisible-umbrella': makeExtraProfile(
    'Geodesic Rib Suspension',
    'UNCOVERED',
    'dark-to-cream',
    -1,
    ['01 / 8 ANODIZED RIBS', 'Zero Canopy Area', 'Bare aerospace spring spokes trace a delicate dome geometry that invites every raindrop inside.', '0.00% DRY'],
    ['02 / J-HOOK HANDLE', 'Museum Promenade', 'Weighted matte anodized handle balances effortlessly during sunny gallery strolls.', '210 GRAMS'],
    ['03 / CRYSTAL CATCHLIGHT', 'Rain Appreciation', 'Transforms sudden downpours into performance architecture.', '98% USELESS']
  ),
  'golden-ice': makeExtraProfile(
    'Bullion Cube Orbit',
    '24K CHILL',
    'cream-to-dark',
    1,
    ['01 / NEVER MELTS', '0% Thermal Dilution', 'Solid brushed 24-karat gold cubes sit motionless in glassware without diluting flavor or temperature.', '0° MELT'],
    ['02 / HONED BASALT DISK', 'Rocks Staging', 'Resting disk elevates bullion ice like tiny neoclassical monuments on bar carts.', '290G PER CUBE'],
    ['03 / CLINK AUTHORITY', 'Precious Chill', 'More heavy metallic theater than refrigeration science ever imagined.', '95% USELESS']
  ),
  'the-neverbook': makeExtraProfile(
    'Sealed Monoblock Tilt',
    'UNREAD',
    'dark-to-cream',
    -1,
    ['01 / ZERO OPENING', 'Solid Sealed Core', 'Charcoal book-cloth casing bound permanently by an Acid Lime rigid spine with zero hinged leaves.', '0 PAGES'],
    ['02 / GOLD LEAF STAMP', 'Archive Cover', 'Stamped minimalist typography proclaims complete literary non-availability on coffee tables.', 'MONOBLOCK'],
    ['03 / ZERO GUILT', 'Never Unfinished', 'Cannot be judged for stopping at chapter one because page one does not exist.', '96% USELESS']
  ),
  'nothing-box': makeExtraProfile(
    'Lifted Lid Containment',
    'EMPTY',
    'dark-to-cream',
    1,
    ['01 / BASALT VAULT', 'Hermetic Vacancy', 'Dense honed stone walls protect strictly zero objects inside an acoustic-damped interior cavity.', '100% SPACE'],
    ['02 / LIME ARCHIVE SEAL', 'Museum Labeling', 'Contrast nameplate certifies audited internal emptiness ready for immediate shelf display.', '1.4 KG STONE'],
    ['03 / FLOATING LID', 'Contained Serenity', 'Open anytime to double-check that nothing remains undisturbed.', '99% USELESS']
  ),
  'the-pet-rock': makeExtraProfile(
    'Mineral Specimen Orbit',
    'STILLNESS',
    'cream-to-dark',
    -1,
    ['01 / VOLCANIC BOULDER', 'Pitted Basalt Companion', 'Selected raw basalt stone requiring zero walks, zero kibble, and zero veterinary insurance.', '0 CALORIES'],
    ['02 / SADDLE LEATHER NEST', 'Tailored Bedding', 'Hand-stitched chestnut cushion over travertine gives geological inertia five-star lodging.', '24/7 CALM'],
    ['03 / ZERO BARKING', 'Quiet Loyalty', 'Stays in exact position across decades without shedding.', '98% USELESS']
  ),
  'silent-vinyl': makeExtraProfile(
    'Grooveless Platter Spin',
    'NO TRACKS',
    'dark-to-cream',
    1,
    ['01 / MIRROR 180G DISC', '0.00 BPM Pressing', 'Optical polycarbonate vinyl completely free of modulations plays pure room ambiance at 33⅓ RPM.', '0 TRACKS'],
    ['02 / BRASS STABILIZER', 'Machined Puck', 'Turns gently at center spindle to anchor absolute acoustic peace on brushed aluminum decks.', '450G PUCK'],
    ['03 / SIDE A & B SILENCE', 'Double Album Quiet', 'Flip cleanly after 22 minutes of uninterrupted stillness.', '97% USELESS']
  ),
  'crystal-anvil': makeExtraProfile(
    'Lead-Crystal Forge Refraction',
    'FRAGILE',
    'dark-to-cream',
    -1,
    ['01 / BOROSILICATE HORN', 'Zero-Strike Forge', 'Diamond-polished optical anvil shape celebrates heavy blacksmith geometry in shatterable crystal.', '0 STRIKES'],
    ['02 / HIGH-IOR FACETS', 'Light Trap', 'Sharp bevels bounce studio illumination cleanly through solid clear stepped horn and heel.', '1.62 IOR'],
    ['03 / STRICTLY DECOR', 'Hammer Prohibited', 'Built to fracture majestically if anyone confuses minimalism for metallurgy.', '98% USELESS']
  ),
  'unwired-headphones': makeExtraProfile(
    'Driverless Arch Orbit',
    'UNPAIRED',
    'dark-to-cream',
    1,
    ['01 / ZERO DRIVERS', 'Acoustic Vacuum Cans', 'CNC aluminum shells stuffed with silent lambskin foam insulate you from Slack calls and playlists alike.', '0.00 HZ'],
    ['02 / ACID LIME RINGS', 'Broadcast Signaling', 'High-visibility earcup bezels signal deep imaginary focus from across every studio desk.', 'NO BT SYNC'],
    ['03 / INFINITE BATTERY', 'Zero Charging Needed', 'Never whispers low-battery chimes in the middle of quiet contemplation.', '96% USELESS']
  ),
  '24k-paperclip': makeExtraProfile(
    'Soft Gold Loop Float',
    'YIELD-1',
    'cream-to-dark',
    -1,
    ['01 / 140MM GOLD WIRE', 'Zero Spring Force', 'Pure 24K conceptual bullion bent into trombone geometry yields instantly if asked to hold a single sheet.', '0 SHEETS'],
    ['02 / WALNUT REST DECK', 'Gallery Desk Mount', 'Rests angled atop oiled American walnut grain for luminous morning desk contrast.', '24K GOLD'],
    ['03 / SOFT LUXURY', 'Strictly Ceremonial', 'Reminds urgent tax folders who truly governs office taste.', '96% USELESS']
  ),
  'aero-spoiler-bookend': makeExtraProfile(
    'Swan-Neck Aero Sweep',
    'ZERO LIFT',
    'dark-to-cream',
    1,
    ['01 / 2×2 CARBON FOIL', 'Stationary DRS Plane', 'Autoclave twill carbon mainplane and upper flap generate exact 0.00 N downforce beside untouched novels.', '0.00 N LIFT'],
    ['02 / ACID ENDPLATES', 'Pit-Lane Geometry', 'Laser-trimmed #B6F33A strakes slice straight through stale air-conditioned office air.', 'LOCKED DRS'],
    ['03 / SWAN-NECK PYLONS', 'Travertine Anchor', 'Bead-blasted aluminum uprights bolt Formula poise straight onto travertine.', '97% USELESS']
  ),
  'inkless-fountain-pen': makeExtraProfile(
    'Unsplit Nib Ceremony',
    'UNWRITTEN',
    'cream-to-dark',
    -1,
    ['01 / SOLID 24K NIB', 'Zero Ink Slit', 'Classically sculpted obsidian resin barrel culminates in an unsplit gold nib incapable of blotting.', '0.00 ML INK'],
    ['02 / DRY CRYSTAL WELL', 'Ambient Dipping', 'Machined lead-crystal inkwell rests dry beside contracts you will never technically sign.', 'OPTICAL WELL'],
    ['03 / EXECUTIVE GESTURE', 'Endless Drafts', 'Wave thoughtfully above ivory stationery with zero stain liability forever.', '96% USELESS']
  )
}

export function getScrollProfile(slug: string): ProductScrollProfile {
  return PRODUCT_SCROLL_PROFILES[slug] || PRODUCT_SCROLL_PROFILES['luxury-air-box']
}
