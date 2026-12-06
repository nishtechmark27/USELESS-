import type { Product } from '../types'

export const newProducts: Product[] = [
  {
    id: 'prod-13',
    slug: 'full-wet-tyre',
    sku: 'USL-013-WET',
    name: 'FULL WET™ TYRE',
    subtitle: 'Formula-spec blue wet compound engineered exclusively for indoor parquet flooring.',
    price: 38999,
    category: 'Motorsport Absurdia',
    collectionId: 'motorsport-absurdia',
    badge: 'NEW ARRIVAL',
    isNewArrival: true,
    isBestSeller: true,
    isLimitedEdition: true,
    limitedEditionCount: 'Edition of 88 Monsoon Apex Units',
    availabilityLabel: 'Fictional Demo Edition — 0% Track Mileage',
    shortDescription:
      'A blue-sidewall Formula-style full-wet racing tyre capable of dispersing 85 liters of imaginary rain per second beside your sofa.',
    detailedDescription:
      'Every Sunday race strategy team prays for rain and then immediately complains when the track gets wet. USELESS™ solves the drama by removing the car entirely. Moulded in signature electric Formula Wet Blue (#1D6FE8) with deep directional drainage channels, brushed forged-alloy 10-spoke rim, and an anodized Acid Lime center-lock nut—ready to sit motionless in your loft.',
    whyItExists:
      'Because nothing communicates raw, unhurried authority like a monsoon-spec Grand Prix tyre anchoring your living room corner.',
    originStory:
      'Rescued from a fictional pitlane after a race strategist ordered full-wet rubber on a bone-dry desert weekend and insisted it was "aesthetic hedging."',
    uselessScore: 99,
    pointlessRating: '5.00 / 5.00 Pointless Stars',
    certificateSerial: 'CERT-USL-WET-2026',
    image: '/images/products/full-wet-tyre.svg',
    motionSignature: 'orbital-spin',
    angles: [
      { id: 'wet-front', label: 'Blue Sidewall Elevation', src: '/images/products/full-wet-tyre.svg', caption: 'Full-wet compound tread & center-lock alloy.' },
      { id: 'wet-explode', label: 'Exploded Brake Core', src: '/images/products/full-wet-tyre.svg', caption: 'Carbon-ceramic rotor & hub separation.' }
    ],
    specifications: [
      { label: 'Water Dispersion', value: '85 L/sec (Carpet Only)' },
      { label: 'Top Speed', value: '0.00 km/h' },
      { label: 'Compound Color', value: 'Formula Wet Blue (#1D6FE8)' },
      { label: 'Pitstop Duration', value: 'Infinite' },
      { label: 'Downforce', value: 'Gravity Only' }
    ],
    materialsAndDimensions: [
      'Tread: High-grip vulcanized wet-compound blue elastomer',
      'Rim: CNC forged 6061 aluminum 10-spoke monoblock',
      'Dimensions: 720 mm outer diameter × 405 mm width'
    ],
    whatsIncluded: [
      '1 × USELESS™ FULL WET™ TYRE (Single Corner)',
      '1 × Center-Lock Display Nut',
      '1 × Certificate of Zero Laps Completed'
    ],
    careInstructions: [
      'Do not fit onto commuter hatchbacks.',
      'Do not attempt 1.8-second pitstops on hardwood floors.'
    ],
    shippingSummary: 'Frontend demo only. Arrives pre-scrubbed for zero grip.',
    relatedSlugs: ['the-pitwall-wheel', 'zero-lap-helmet', 'participation-trophy-2'],
    accentNote: 'Warm up with tyre blankets purely for theatrical effect.'
  },
  {
    id: 'prod-14',
    slug: 'furry-wine-glass',
    sku: 'USL-014-FUR',
    name: 'FURRY™ WINE GLASS',
    subtitle: 'Hand-blown optical crystal Burgundy goblet tailored in acoustic cream shearling.',
    price: 7499,
    category: 'Surreal Couture',
    collectionId: 'surreal-couture',
    badge: 'NEW ARRIVAL',
    isNewArrival: true,
    availabilityLabel: 'Fictional Demo Edition — Dry Clean Only',
    shortDescription:
      'Finally, a luxury wine goblet upholstered in plush faux-fur so every sip becomes an unforgettable textile hazard.',
    detailedDescription:
      'Glassware has been cold, slick, and dishwasher-compatible for far too long. The FURRY™ WINE GLASS wraps a delicate museum-grade borosilicate Burgundy bowl in 18mm combed ivory shearling fur tufts. Impossible to wash, hostile to red wine stains, and astonishingly comforting to cradle while judging your guests.',
    whyItExists:
      'Because winter evenings demand glassware that requires brushing rather than rinsing.',
    originStory:
      'Born when our surreal couture studio merged a Milanese runway coat sample with a fragile sommelier tasting glass during Fashion Week.',
    uselessScore: 98,
    pointlessRating: '4.97 / 5.00 Pointless Stars',
    certificateSerial: 'CERT-USL-FUR-0441',
    image: '/images/products/furry-wine-glass.svg',
    motionSignature: 'buoyant-float',
    angles: [
      { id: 'fur-main', label: 'Shearling Goblet', src: '/images/products/furry-wine-glass.svg', caption: 'Crystal bowl wrapped in combed ivory fur.' },
      { id: 'fur-stem', label: 'Gilded Stem Profile', src: '/images/products/furry-wine-glass.svg', caption: 'Slender stem & 24k plated base.' }
    ],
    specifications: [
      { label: 'Dishwasher Safe', value: 'Absolutely Not' },
      { label: 'Stain Resistance', value: '-100% (Absorbs Cabernet)' },
      { label: 'Fur Density', value: '1,200 gsm Tactile Fluff' },
      { label: 'Liquid Clarity', value: 'Completely Obscured' }
    ],
    materialsAndDimensions: [
      'Bowl: Mouth-blown lead-free optical crystal',
      'Coat: Hand-tufted hypoallergenic ivory acoustic shearling',
      'Dimensions: 245 mm height × 108 mm diameter'
    ],
    whatsIncluded: [
      '1 × FURRY™ WINE GLASS',
      '1 × Miniature Brass Fur Comb',
      '1 × Certificate of Unwashable Luxury'
    ],
    careInstructions: [
      'Blow-dry on cool setting after conceptual toasts.',
      'Pair strictly with Invisible Water for stain-free longevity.'
    ],
    shippingSummary: 'Frontend demo only. Packaged in velvet-lined hatbox.',
    relatedSlugs: ['invisible-water', 'golden-ice', 'useless-scissors'],
    accentNote: 'Best served with room-temperature air.'
  },
  {
    id: 'prod-15',
    slug: 'useless-scissors',
    sku: 'USL-015-SCS',
    name: 'USELESS™ SCISSORS',
    subtitle: '24k brushed-gold couture loops permanently welded to blunt mirror blades.',
    price: 12999,
    category: 'Surreal Couture',
    collectionId: 'surreal-couture',
    badge: 'LIMITED EDITION',
    isLimitedEdition: true,
    limitedEditionCount: 'Edition of 120 Unopenable Shears',
    availabilityLabel: 'Fictional Demo Edition — Permanently Closed',
    shortDescription:
      'High-fashion tailored shears cast with asymmetrical gold handles and blades precision-welded shut so zero paper is ever harmed.',
    detailedDescription:
      'Inspired by the absurd opulence of couture atelier shears—then stripped of all violence toward ribbon and cardstock. USELESS™ SCISSORS pair ergonomic asymmetrical 24k gold-plated brass rings with thick mirror-polished steel blades fused together by a solid titanium stop-pin. Rest them atop an Unfinished Notebook to project ruthless creative taste.',
    whyItExists:
      'Every desk looks sharper with sculptural shears; nobody actually needs to cut receipts.',
    originStory:
      'Commissioned for a ribbon-cutting ceremony where the founders refused to open the exhibition.',
    uselessScore: 97,
    pointlessRating: '4.94 / 5.00 Pointless Stars',
    certificateSerial: 'CERT-USL-SCS-0120',
    image: '/images/products/useless-scissors.svg',
    motionSignature: 'pendulum-sway',
    angles: [
      { id: 'scs-main', label: 'Fused Shear Elevation', src: '/images/products/useless-scissors.svg', caption: 'Welded blades with asymmetrical gold loops.' },
      { id: 'scs-pivot', label: 'Locked Pivot Pin', src: '/images/products/useless-scissors.svg', caption: '0° opening angle tolerance.' }
    ],
    specifications: [
      { label: 'Max Opening Angle', value: '0.00° (Welded Shut)' },
      { label: 'Edge Sharpness', value: 'Butter-Knife Round' },
      { label: 'Paper Cut per Hour', value: '0 Sheets' },
      { label: 'TSA Compliance', value: 'Still Questionable' }
    ],
    materialsAndDimensions: [
      'Handles: Cast C36000 brass finished in satin 24k gold',
      'Blades: Mirror-finished 316L stainless steel (fused)',
      'Dimensions: 230 mm × 88 mm × 12 mm'
    ],
    whatsIncluded: [
      '1 × USELESS™ SCISSORS',
      '1 × Acid Lime Monogram Dust Pouch',
      '1 × Certificate of Non-Incision'
    ],
    careInstructions: [
      'Do not pry open; the weld is proud of its stubbornness.',
      'Polish gold loops after dramatic desk gestures.'
    ],
    shippingSummary: 'Frontend demo only. Delivered safely incapable of opening its own box.',
    relatedSlugs: ['24k-paperclip', 'the-neverbook', 'furry-wine-glass'],
    accentNote: 'Cannot cut tags off new clothes.'
  },
  {
    id: 'prod-16',
    slug: 'the-pitwall-wheel',
    sku: 'USL-016-PWL',
    name: 'THE PITWALL WHEEL',
    subtitle: '24 rotary telemetry dials wired to zero engines, zero cars, and zero gearboxes.',
    price: 49999,
    category: 'Motorsport Absurdia',
    collectionId: 'motorsport-absurdia',
    badge: 'BEST SELLER',
    isBestSeller: true,
    availabilityLabel: 'Fictional Demo Edition — Neutral Forever',
    shortDescription:
      'Forged carbon-fiber Grand Prix steering yoke with clicking anodized dials, carbon paddles, and an OLED readout permanently fixed on BOX FOR NOTHING.',
    detailedDescription:
      'Why limit obsessive button-turning to racing drivers? THE PITWALL WHEEL gives you ten click-detent rotary switches labeled DIFF, STRAT, EGO, and VIBES, twin magnetic carbon paddle shifters, and suede grip bolsters—mounted to a brushed billet stand with zero wireless transmitter inside.',
    whyItExists:
      'So you can adjust imaginary brake bias during tedious spreadsheet meetings.',
    originStory:
      'Assembled by former sim-racing perfectionists who spent 90% of their time tweaking steering wheel mappings and 0% driving.',
    uselessScore: 98,
    pointlessRating: '4.99 / 5.00 Pointless Stars',
    certificateSerial: 'CERT-USL-PWL-0044',
    image: '/images/products/the-pitwall-wheel.svg',
    motionSignature: 'gyro-sweep',
    angles: [
      { id: 'pwl-front', label: 'Carbon Telemetry Face', src: '/images/products/the-pitwall-wheel.svg', caption: 'OLED screen + 10 anodized encoders.' },
      { id: 'pwl-rear', label: 'Magnetic Paddle Shifters', src: '/images/products/the-pitwall-wheel.svg', caption: 'Twin forged carbon paddles.' }
    ],
    specifications: [
      { label: 'Connected Vehicles', value: '0 Chassis' },
      { label: 'Rotary Encoders', value: '10 Tactile Detents (Unwired)' },
      { label: 'OLED Readout', value: 'BOX FOR NOTHING' },
      { label: 'Steering Lock', value: 'Infinite Desk Rotation' }
    ],
    materialsAndDimensions: [
      'Chassis: 5mm Prepreg 3K Twill Carbon Fiber',
      'Grips: Hand-stitched charcoal Alcantara',
      'Dimensions: 290 mm × 168 mm × 95 mm'
    ],
    whatsIncluded: [
      '1 × THE PITWALL WHEEL',
      '1 × Billet Desk Pedestal',
      '1 × Certificate of Zero Telemetry'
    ],
    careInstructions: [
      'Shift gears imaginarily whenever your inbox overflows.',
      'Never plug into a simulator; it ruins the serenity.'
    ],
    shippingSummary: 'Frontend demo only. Dispatches in flight-style hard case.',
    relatedSlugs: ['full-wet-tyre', 'zero-lap-helmet', 'unnecessary-button'],
    accentNote: 'Fastest lap time: Not Applicable.'
  },
  {
    id: 'prod-17',
    slug: 'zero-lap-helmet',
    sku: 'USL-017-HLM',
    name: 'ZERO-LAP HELMET',
    subtitle: 'FIA-inspired aero shell fitted with an 100% opaque obsidian visor.',
    price: 44999,
    category: 'Motorsport Absurdia',
    collectionId: 'motorsport-absurdia',
    badge: 'LIMITED EDITION',
    isLimitedEdition: true,
    limitedEditionCount: 'Edition of 50 Sightless Shells',
    availabilityLabel: 'Fictional Demo Edition — 0% Optical Visibility',
    shortDescription:
      'Wind-tunnel sculpted carbon racing helmet featuring a rear aero spoiler and a solid blackout visor engineered to block 100% of reality.',
    detailedDescription:
      'Modern racing helmets prioritize peripheral vision. ZERO-LAP HELMET takes the bolder route of total visual serenity: a glossy matte-obsidian shell, signature Acid Lime pinstripe, chin intake vents, and a solid carbon-laminated opaque shield that lets you sit motionless in total darkness while looking extraordinarily fast.',
    whyItExists:
      'Peak aerodynamics for people who refuse to leave the couch.',
    originStory:
      'Created after an endurance driver asked for "less glare" and our design lab accidentally tinted the visor to 0.00% light transmission.',
    uselessScore: 97,
    pointlessRating: '4.93 / 5.00 Pointless Stars',
    certificateSerial: 'CERT-USL-HLM-0050',
    image: '/images/products/zero-lap-helmet.svg',
    motionSignature: 'orbital-spin',
    angles: [
      { id: 'hlm-main', label: 'Aero Profile', src: '/images/products/zero-lap-helmet.svg', caption: 'Obsidian carbon shell with rear spoiler.' },
      { id: 'hlm-visor', label: 'Opaque Shield', src: '/images/products/zero-lap-helmet.svg', caption: '0% VLT blackout visor plate.' }
    ],
    specifications: [
      { label: 'Light Transmission', value: '0.00% VLT (Total Blackout)' },
      { label: 'Crash Rating', value: 'Conceptual Only (Do Not Drive)' },
      { label: 'Aero Drag', value: 'Optimized for Bookshelves' },
      { label: 'Radio Comms', value: 'Unplugged Silence' }
    ],
    materialsAndDimensions: [
      'Shell: Autoclave-cured matte carbon composite',
      'Visor: Solid CNC anodized blackout shield',
      'Dimensions: 340 mm × 260 mm × 275 mm'
    ],
    whatsIncluded: [
      '1 × ZERO-LAP HELMET',
      '1 × Velvet Visor Sock',
      '1 × Certificate of Blind Velocity'
    ],
    careInstructions: [
      'NEVER wear while operating vehicles, scooters, or rolling chairs.',
      'Display on travertine beside FULL WET™ TYRE.'
    ],
    shippingSummary: 'Frontend demo only. Strictly sculptural.',
    relatedSlugs: ['full-wet-tyre', 'the-pitwall-wheel', 'unwired-headphones'],
    accentNote: 'Guarantees zero distraction from traffic or reality.'
  },
  {
    id: 'prod-18',
    slug: 'participation-trophy-2',
    sku: 'USL-018-TRP',
    name: 'PARTICIPATION TROPHY 2.0',
    subtitle: 'Architectural titanium ring celebrating the bare minimum with museum dignity.',
    price: 9499,
    category: 'Surreal Couture',
    collectionId: 'surreal-couture',
    badge: 'BEST SELLER',
    isBestSeller: true,
    availabilityLabel: 'Fictional Demo Edition — Awarded to Everyone',
    shortDescription:
      'Stepped basalt pedestal supporting a hollow brushed-titanium halo engraved "0TH PLACE — SHOWED UP."',
    detailedDescription:
      'Traditional trophies celebrate grueling victory. PARTICIPATION TROPHY 2.0 elevates simply existing in the room to architectural high art. A heavy chamfered volcanic stone base supports a precision-turned titanium ring with a floating Acid Lime accent collar—recognizing attendance without effort.',
    whyItExists:
      'Because surviving Monday morning deserves museum-grade hardware.',
    originStory:
      'Presented to our entire Shadow Company team after we successfully postponed three meetings in a row.',
    uselessScore: 95,
    pointlessRating: '4.91 / 5.00 Pointless Stars',
    certificateSerial: 'CERT-USL-TRP-0200',
    image: '/images/products/participation-trophy-2.svg',
    motionSignature: 'monolith-drop',
    angles: [
      { id: 'trp-front', label: 'Pedestal Elevation', src: '/images/products/participation-trophy-2.svg', caption: 'Titanium ring on stepped basalt plinth.' },
      { id: 'trp-plaque', label: '0th Place Plaque', src: '/images/products/participation-trophy-2.svg', caption: 'Engraved solid brass plaque.' }
    ],
    specifications: [
      { label: 'Placement Awarded', value: '0th Place (Unranked)' },
      { label: 'Minimum Effort Req.', value: '0.01% Attendance' },
      { label: 'Ring Composition', value: 'Grade-5 Brushed Titanium' },
      { label: 'Prestige Level', value: 'Self-Assigned' }
    ],
    materialsAndDimensions: [
      'Base: Honed stepped black basalt (1.8 kg)',
      'Sculpture: Turned Grade-5 Titanium Torus + Acid Lime collar',
      'Dimensions: 140 mm × 140 mm × 285 mm'
    ],
    whatsIncluded: [
      '1 × PARTICIPATION TROPHY 2.0',
      '1 × Pre-signed Congratulatory Card ("You Were There")',
      '1 × Certificate of Mild Presence'
    ],
    careInstructions: [
      'Place prominently behind webcam during video calls.',
      'Accept compliments modestly.'
    ],
    shippingSummary: 'Frontend demo only. Everyone qualifies immediately.',
    relatedSlugs: ['golden-ice', 'the-pet-rock', 'premium-brick'],
    accentNote: 'No competition required.'
  },
  {
    id: 'prod-19',
    slug: 'premium-air',
    sku: 'USL-019-PMA',
    name: 'PREMIUM AIR™',
    subtitle: 'Pressurized aerospace canister reading a proud, unmoving 0.00 BAR.',
    price: 5499,
    category: 'Atmospheric Goods',
    collectionId: 'atmospheric-goods',
    badge: 'NEW ARRIVAL',
    isNewArrival: true,
    availabilityLabel: 'Fictional Demo Edition — Ambient Pressure',
    shortDescription:
      'Brushed aluminum & borosilicate sight-glass cylinder topped with a real analog gauge permanently reading zero pressure.',
    detailedDescription:
      'Unlike ordinary canned air that tries to clean your keyboard, PREMIUM AIR™ refuses to leave its cylinder. Features a thick borosilicate viewing chamber, CNC aluminum endcaps, an Acid Lime knurled purge crown, and a precision analog dial pinned permanently at 0.00 BAR—confirming your air is completely unbothered.',
    whyItExists:
      'For collectors who want the industrial beauty of scuba hardware without leaving their desk.',
    originStory:
      'Bottled at sea level in a quiet design studio where nobody felt like turning on the compressor.',
    uselessScore: 98,
    pointlessRating: '4.96 / 5.00 Pointless Stars',
    certificateSerial: 'CERT-USL-PMA-0000',
    image: '/images/products/premium-air.svg',
    motionSignature: 'buoyant-float',
    angles: [
      { id: 'pma-main', label: 'Gauge Cylinder', src: '/images/products/premium-air.svg', caption: 'Sight-glass canister with 0.00 BAR dial.' },
      { id: 'pma-valve', label: 'Purge Crown', src: '/images/products/premium-air.svg', caption: 'Anodized Acid Lime knurled top valve.' }
    ],
    specifications: [
      { label: 'Internal Pressure', value: '0.00 BAR Gauge (1 ATM)' },
      { label: 'Breathability', value: 'Identical to Room Air' },
      { label: 'Refill Cycle', value: 'Self-Equalizing' },
      { label: 'Dust Blowing Power', value: '0.00 PSI' }
    ],
    materialsAndDimensions: [
      'Chamber: 4mm Borosilicate optical cylinder',
      'Caps: Brushed 6061 aluminum + brass analog dial',
      'Dimensions: 96 mm diameter × 240 mm height'
    ],
    whatsIncluded: [
      '1 × PREMIUM AIR™ Cylinder',
      '1 × Calibrated 0.00 BAR Analog Gauge',
      '1 × Certificate of Ambient Purity'
    ],
    careInstructions: [
      'Turn the top valve dramatically; listen to nothing escape.',
      'Do not compress; air prefers relaxing.'
    ],
    shippingSummary: 'Frontend demo only. Equalized with local atmosphere.',
    relatedSlugs: ['luxury-air-box', 'invisible-water', 'nothing-box'],
    accentNote: 'Zero compressed propellants used.'
  },
  {
    id: 'prod-20',
    slug: 'the-invisible-umbrella',
    sku: 'USL-020-IUM',
    name: 'INVISIBLE™ UMBRELLA',
    subtitle: '2026 Atelier Edition: twelve optical crystal filaments, zero canopy.',
    price: 7999,
    category: 'Atmospheric Goods',
    collectionId: 'atmospheric-goods',
    badge: 'LIMITED EDITION',
    isLimitedEdition: true,
    limitedEditionCount: 'Edition of 60 Atelier Canopies',
    availabilityLabel: 'Fictional Demo Edition — 100% Rain Permeable',
    shortDescription:
      'Upgraded 2026 collector edition featuring twelve radially tensioned optical filaments, carbon shaft, and zero fabric.',
    detailedDescription:
      'Building upon our cult wireframe silhouette, the 2026 INVISIBLE™ UMBRELLA upgrades to a twelve-rib geodesic crown with a luminous Acid Lime tension ring and ebonized oak J-handle. Designed for monsoon walks where getting soaked is part of the aesthetic manifesto.',
    whyItExists:
      'Because holding twelve crystal ribs over your head in pouring rain is pure performance art.',
    originStory:
      'Commissioned by an architectural pavilion curator who hated how opaque umbrellas ruined skylight photographs.',
    uselessScore: 98,
    pointlessRating: '4.96 / 5.00 Pointless Stars',
    certificateSerial: 'CERT-USL-IUM-0060',
    image: '/images/products/the-invisible-umbrella.svg',
    motionSignature: 'pendulum-sway',
    angles: [
      { id: 'ium-main', label: '12-Rib Crown', src: '/images/products/the-invisible-umbrella.svg', caption: 'Geodesic filament canopy with zero nylon.' },
      { id: 'ium-handle', label: 'Ebonized Handle', src: '/images/products/the-invisible-umbrella.svg', caption: 'Turned oak grip with brass collar.' }
    ],
    specifications: [
      { label: 'Waterproofing', value: '0.00% (Direct Downpour)' },
      { label: 'Filament Count', value: '12 Geodesic Crystal Ribs' },
      { label: 'Shaft', value: 'Matte 3K Carbon Fiber' },
      { label: 'Wind Inversion Risk', value: 'Zero (Wind Passes Free)' }
    ],
    materialsAndDimensions: [
      'Shaft: Pultruded matte carbon fiber',
      'Ribs: Twelve 3mm refractive polycarbonate rods',
      'Span: 1,040 mm open diameter'
    ],
    whatsIncluded: [
      '1 × INVISIBLE™ UMBRELLA (2026 Atelier Edition)',
      '1 × Lime Tension Ring',
      '1 × Certificate of Total Precipitation Acceptance'
    ],
    careInstructions: [
      'Shake briskly indoors even though it is already dry.',
      'Store in umbrella stand to confuse visitors.'
    ],
    shippingSummary: 'Frontend demo only. Waterproof sleeve omitted.',
    relatedSlugs: ['invisible-umbrella', 'invisible-water', 'premium-air'],
    accentNote: 'Rated for Category 5 hurricanes (psychologically).'
  },
  {
    id: 'prod-21',
    slug: 'golden-ice',
    sku: 'USL-021-GLD',
    name: 'GOLDEN ICE™',
    subtitle: 'Three solid 24k gold-alloy cubes engineered to stay warm and ruin drinks.',
    price: 29999,
    category: 'Surreal Couture',
    collectionId: 'surreal-couture',
    badge: 'LIMITED EDITION',
    isLimitedEdition: true,
    limitedEditionCount: 'Edition of 40 Chilled Sets',
    availabilityLabel: 'Fictional Demo Edition — Melting Point 1,064°C',
    shortDescription:
      'Three beveled 24k mirror-gold cubes resting on an obsidian rocks tray—heavy enough to crack crystal glassware.',
    detailedDescription:
      'Ordinary ice melts, waters down single malts, and costs nothing. GOLDEN ICE™ solves dilution forever by casting three solid 28mm beveled cubes from mirror-polished 24k gold alloy. Drop them into Invisible Water or place them on your bar cart to proclaim that thermodynamics is for amateurs.',
    whyItExists:
      'Zero dilution, maximum sink velocity, and absurd bar-cart luminosity.',
    originStory:
      'Inspired by stainless-steel whiskey stones—then stripped of thermal efficiency and priced at pure satire.',
    uselessScore: 96,
    pointlessRating: '4.92 / 5.00 Pointless Stars',
    certificateSerial: 'CERT-USL-GLD-0040',
    image: '/images/products/golden-ice.svg',
    motionSignature: 'monolith-drop',
    angles: [
      { id: 'gld-main', label: 'Three Cube Array', src: '/images/products/golden-ice.svg', caption: 'Beveled 24k gold cubes on obsidian tray.' },
      { id: 'gld-tray', label: 'Rocks Tray', src: '/images/products/golden-ice.svg', caption: 'Honed basalt presentation coaster.' }
    ],
    specifications: [
      { label: 'Melting Point', value: '1,064°C (Warm on Arrival)' },
      { label: 'Dilution Rate', value: '0.00 ml / Century' },
      { label: 'Glass Cracking Risk', value: 'Extremely High' },
      { label: 'Cooling Efficiency', value: 'Negligible' }
    ],
    materialsAndDimensions: [
      'Cubes: 3 × 28 mm chamfered 24k PVD gold-plated brass',
      'Tray: Honed matte obsidian stone coaster (120 mm)',
      'Mass: 610 g total'
    ],
    whatsIncluded: [
      '3 × GOLDEN ICE™ Cubes',
      '1 × Obsidian Presentation Coaster',
      '1 × Certificate of Zero Dilution'
    ],
    careInstructions: [
      'Do not drop into delicate FURRY™ WINE GLASS.',
      'Do not chew; it is literally metal.'
    ],
    shippingSummary: 'Frontend demo only. Arrives comfortably at room temperature.',
    relatedSlugs: ['furry-wine-glass', '24k-paperclip', 'participation-trophy-2'],
    accentNote: 'Will never water down your Invisible Water.'
  },
  {
    id: 'prod-22',
    slug: 'the-neverbook',
    sku: 'USL-022-NVB',
    name: 'THE NEVERBOOK™',
    subtitle: '400 archival pages permanently bolted shut by a solid-brass C-clamp.',
    price: 6999,
    category: 'Void Stationery',
    collectionId: 'void-stationery',
    badge: 'NEW ARRIVAL',
    isNewArrival: true,
    availabilityLabel: 'Fictional Demo Edition — Permanently Locked',
    shortDescription:
      'An architectural linen-bound hardcover clamped closed with solid machined brass hardware so you can never read or write in it.',
    detailedDescription:
      'Even the Unfinished Notebook leaves open the stressful possibility that you might eventually write a sentence. THE NEVERBOOK™ removes temptation permanently: 400 cotton pages bound in charcoal bookcloth and secured at the fore-edge by a heavy machined solid-brass compression clamp with welded threads.',
    whyItExists:
      'Absolute relief from blank-page anxiety, wrapped in museum-grade binding.',
    originStory:
      'Designed for writers suffering from terminal perfectionism who asked for a book that "cannot be ruined by their first draft."',
    uselessScore: 99,
    pointlessRating: '4.98 / 5.00 Pointless Stars',
    certificateSerial: 'CERT-USL-NVB-0400',
    image: '/images/products/the-neverbook.svg',
    motionSignature: 'monolith-drop',
    angles: [
      { id: 'nvb-main', label: 'Clamped Monolith', src: '/images/products/the-neverbook.svg', caption: 'Charcoal linen volume bolted shut in brass.' },
      { id: 'nvb-clamp', label: 'Fore-Edge Clamp', src: '/images/products/the-neverbook.svg', caption: 'Welded-thread solid brass compression lock.' }
    ],
    specifications: [
      { label: 'Readable Pages', value: '0 of 400 (Locked)' },
      { label: 'Opening Torque', value: 'Infinite (Welded Clamp)' },
      { label: 'Plot Twist', value: 'Probably Blank Inside' },
      { label: 'Spine Flex', value: '0.00°' }
    ],
    materialsAndDimensions: [
      'Cover: Charcoal Belgian linen over 4mm greyboard',
      'Clamp: Solid CNC C36000 brass with welded bolt',
      'Dimensions: 180 mm × 250 mm × 38 mm'
    ],
    whatsIncluded: [
      '1 × THE NEVERBOOK™ (Factory Sealed Forever)',
      '0 × Keys or Allen Wrenches',
      '1 × Certificate of Unwritten Wisdom'
    ],
    careInstructions: [
      'Display on coffee table beside Unfinished Notebook for contrast.',
      'Tell dinner guests it contains your unreleased manifesto.'
    ],
    shippingSummary: 'Frontend demo only. Cannot be opened in transit or at home.',
    relatedSlugs: ['unfinished-notebook', 'nothing-box', '24k-paperclip'],
    accentNote: 'Zero spoilers inside.'
  },
  {
    id: 'prod-23',
    slug: 'nothing-box',
    sku: 'USL-023-NBX',
    name: 'NOTHING™ BOX',
    subtitle: 'CNC obsidian vault nesting a smaller empty box inside a velvet void.',
    price: 8999,
    category: 'Atmospheric Goods',
    collectionId: 'atmospheric-goods',
    badge: 'BEST SELLER',
    isBestSeller: true,
    availabilityLabel: 'Fictional Demo Edition — Double-Layered Emptiness',
    shortDescription:
      'Matte-black anodized aluminum vault whose precision lid lifts to reveal a velvet chamber holding a second, smaller empty box.',
    detailedDescription:
      'Why settle for one container of nothing when Russian-doll recursion makes vacancy twice as ceremonial? NOTHING™ BOX is milled from solid matte obsidian aluminum with an Acid Lime interior gasket. Open the magnetic lid to discover a velvet-lined inner box containing strictly curated space.',
    whyItExists:
      'The unboxing ritual is 90% of modern luxury—so we made unboxing the entire product.',
    originStory:
      'Conceived during a packaging meeting where everyone preferred opening the prototype mailer to inspecting what was inside.',
    uselessScore: 98,
    pointlessRating: '4.97 / 5.00 Pointless Stars',
    certificateSerial: 'CERT-USL-NBX-0888',
    image: '/images/products/nothing-box.svg',
    motionSignature: 'tactile-snap',
    angles: [
      { id: 'nbx-open', label: 'Nested Void', src: '/images/products/nothing-box.svg', caption: 'Outer CNC lid lifted revealing inner vault.' },
      { id: 'nbx-gasket', label: 'Acid Lime Seal', src: '/images/products/nothing-box.svg', caption: 'Precision anodized perimeter gasket.' }
    ],
    specifications: [
      { label: 'Nested Layers', value: '2 Empty Boxes' },
      { label: 'Velvet Lining', value: 'Japanese Carbon Flock' },
      { label: 'Practical Payload', value: '0.00 g' },
      { label: 'Unboxing Satisfaction', value: '100%' }
    ],
    materialsAndDimensions: [
      'Outer Shell: Bead-blasted anodized 6061 aluminum',
      'Inner Box: Lacquered matte obsidian card + Acid Lime rim',
      'Dimensions: 160 mm × 160 mm × 110 mm'
    ],
    whatsIncluded: [
      '1 × Outer NOTHING™ BOX',
      '1 × Inner Smaller NOTHING™ BOX',
      '1 × Certificate of Recursive Emptiness'
    ],
    careInstructions: [
      'Unbox repeatedly whenever you miss receiving parcels.',
      'Close lid gently to preserve ambient stillness.'
    ],
    shippingSummary: 'Frontend demo only. Ships inside a box containing two empty boxes.',
    relatedSlugs: ['luxury-air-box', 'pocket-sized-nothing', 'premium-nothing-jar'],
    accentNote: 'Two layers of disappointment-free luxury.'
  },
  {
    id: 'prod-24',
    slug: 'the-pet-rock',
    sku: 'USL-024-RCK',
    name: 'THE PET ROCK™',
    subtitle: 'Faceted volcanic obsidian specimen wearing a solid-brass designer collar.',
    price: 3999,
    category: 'Architectural Weight',
    collectionId: 'architectural-weight',
    badge: 'BEST SELLER',
    isBestSeller: true,
    availabilityLabel: 'Fictional Demo Edition — Fully House-Trained',
    shortDescription:
      'A hand-selected polygonal volcanic basalt companion resting on tailored velvet with a brushed brass collar tag reading DOES NOT FETCH.',
    detailedDescription:
      'In 1975 someone sold ordinary river stones in cardboard boxes. Half a century later, USELESS™ elevates geological companionship to brutalist haute-design: a faceted matte-black volcanic specimen seated on an upholstered travertine-velvet cushion and collared in solid brushed brass.',
    whyItExists:
      'Zero vet bills, zero shedding, zero barking during Zoom presentations.',
    originStory:
      'Adopted from an architectural quarry after surviving four million years without needing kibble.',
    uselessScore: 95,
    pointlessRating: '4.93 / 5.00 Pointless Stars',
    certificateSerial: 'CERT-USL-RCK-1975',
    image: '/images/products/the-pet-rock.svg',
    motionSignature: 'monolith-drop',
    angles: [
      { id: 'rck-main', label: 'Collared Specimen', src: '/images/products/the-pet-rock.svg', caption: 'Faceted obsidian stone with brass collar.' },
      { id: 'rck-cushion', label: 'Velvet Bed', src: '/images/products/the-pet-rock.svg', caption: 'Tailored dark velvet resting plinth.' }
    ],
    specifications: [
      { label: 'Obedience ("Stay")', value: '100% Perfect' },
      { label: 'Obedience ("Fetch")', value: '0% (Refuses)' },
      { label: 'Annual Vet Cost', value: '₹0' },
      { label: 'Geological Age', value: 'Approx. 4.2M Years' }
    ],
    materialsAndDimensions: [
      'Specimen: Hand-faceted volcanic basalt (1.2 kg)',
      'Collar: Brushed solid brass strap + Acid Lime tag',
      'Dimensions: 130 mm × 115 mm × 105 mm'
    ],
    whatsIncluded: [
      '1 × THE PET ROCK™ (Named "Inertia")',
      '1 × Velvet Resting Cushion',
      '1 × Brass Tag ("DOES NOT FETCH")'
    ],
    careInstructions: [
      'Praise daily for staying exactly where left.',
      'Do not throw; it is not aerodynamic.'
    ],
    shippingSummary: 'Frontend demo only. Sleeps soundly during shipping.',
    relatedSlugs: ['premium-brick', 'premium-paperweight', 'participation-trophy-2'],
    accentNote: 'House-trained since the Pliocene.'
  },
  {
    id: 'prod-25',
    slug: 'silent-vinyl',
    sku: 'USL-025-VNL',
    name: 'SILENT™ VINYL',
    subtitle: '180g audiophile mirror-black 12" LP pressed with zero audio grooves.',
    price: 4999,
    category: 'Silent Tech',
    collectionId: 'silent-tech',
    badge: 'NEW ARRIVAL',
    isNewArrival: true,
    availabilityLabel: 'Fictional Demo Edition — 33⅓ RPM Silence',
    shortDescription:
      'Dead-silent 12-inch audiophile pressing featuring a completely smooth, grooveless mirror surface and Acid Lime center label.',
    detailedDescription:
      'True audiophiles insist vinyl sounds warmer than streaming. SILENT™ VINYL takes analog purity to its logical endpoint: 180 grams of dead-flat virgin black PVC pressed with zero grooves on either side. Drop the needle at 33⅓ RPM and enjoy 44 minutes of uninterrupted room tone.',
    whyItExists:
      'So your expensive turntable can spin heroically without bothering you with music.',
    originStory:
      'Pressed after an avant-garde mastering engineer forgot to feed audio into the lathe and praised the resulting noise floor.',
    uselessScore: 96,
    pointlessRating: '4.92 / 5.00 Pointless Stars',
    certificateSerial: 'CERT-USL-VNL-0033',
    image: '/images/products/silent-vinyl.svg',
    motionSignature: 'orbital-spin',
    angles: [
      { id: 'vnl-main', label: 'Grooveless Disc', src: '/images/products/silent-vinyl.svg', caption: '180g mirror LP with Acid Lime label.' },
      { id: 'vnl-arm', label: 'Floating Tonearm', src: '/images/products/silent-vinyl.svg', caption: 'Zero-tracking cantilever arm.' }
    ],
    specifications: [
      { label: 'Tracklist', value: 'Side A: 22:00 / Side B: 22:00 Silence' },
      { label: 'Groove Depth', value: '0.00 Microns' },
      { label: 'Playback Speed', value: '33⅓ or 45 RPM (Identical)' },
      { label: 'Dynamic Range', value: 'Infinite' }
    ],
    materialsAndDimensions: [
      'Disc: 180g virgin black mirror PVC (300 mm)',
      'Platter Base: Brushed aluminum spindle hub',
      'Tonearm: Anodized display cantilever'
    ],
    whatsIncluded: [
      '1 × SILENT™ VINYL 12" LP',
      '1 × Brushed Spindle Plinth',
      '1 × Certificate of Analog Quietude'
    ],
    careInstructions: [
      'Dust softly with carbon-fiber brush for zero pops or clicks.',
      'Play at maximum volume for dramatic contrast.'
    ],
    shippingSummary: 'Frontend demo only. Packed in anti-static sleeve.',
    relatedSlugs: ['unwired-headphones', 'the-silent-alarm', 'decorative-usb-cable'],
    accentNote: 'Remastered in complete absence.'
  },
  {
    id: 'prod-26',
    slug: 'crystal-anvil',
    sku: 'USL-026-ANV',
    name: 'CRYSTAL™ ANVIL',
    subtitle: 'Optical borosilicate blacksmith anvil that shatters upon first strike.',
    price: 24999,
    category: 'Architectural Weight',
    collectionId: 'architectural-weight',
    badge: 'LIMITED EDITION',
    isLimitedEdition: true,
    limitedEditionCount: 'Edition of 30 Fragile Anvils',
    availabilityLabel: 'Fictional Demo Edition — Strictly Non-Blacksmithing',
    shortDescription:
      'Museum-grade solid optical glass London-pattern anvil engineered to refract gallery light and collapse if struck with a hammer.',
    detailedDescription:
      'Traditional forged-iron anvils invite violent metalwork. CRYSTAL™ ANVIL preserves the iconic horn, hardy hole, and stepped heel in transparent laboratory borosilicate glass—transforming a symbol of brute industrial force into an object of terrifying fragility.',
    whyItExists:
      'Nothing commands respect on a glass coffee table quite like a glass anvil.',
    originStory:
      'Cast during an art-glass residency when someone misheard "ironwork" as "ion-work" and poured molten crystal into a blacksmith mould.',
    uselessScore: 99,
    pointlessRating: '4.98 / 5.00 Pointless Stars',
    certificateSerial: 'CERT-USL-ANV-0030',
    image: '/images/products/crystal-anvil.svg',
    motionSignature: 'monolith-drop',
    angles: [
      { id: 'anv-main', label: 'Refractive Horn', src: '/images/products/crystal-anvil.svg', caption: 'Optical borosilicate anvil geometry.' },
      { id: 'anv-base', label: 'Prismatic Heel', src: '/images/products/crystal-anvil.svg', caption: 'Acid Lime caustic base plate.' }
    ],
    specifications: [
      { label: 'Hammer Tolerance', value: '0 Strikes' },
      { label: 'Refractive Index', value: '1.52 Optical Borosilicate' },
      { label: 'Mass', value: '6.4 kg of Fragile Pride' },
      { label: 'Forging Output', value: 'Zero Swords' }
    ],
    materialsAndDimensions: [
      'Body: Hand-annealed solid optical borosilicate glass',
      'Plinth: Matte obsidian velvet pad',
      'Dimensions: 290 mm × 110 mm × 145 mm'
    ],
    whatsIncluded: [
      '1 × CRYSTAL™ ANVIL',
      '1 × Warning Plaque ("Do Not Forge")',
      '1 × Certificate of Fragile Authority'
    ],
    careInstructions: [
      'Keep hammers in another zip code.',
      'Wipe lightly with lint-free cloth.'
    ],
    shippingSummary: 'Frontend demo only. Double-boxed in conceptual bubble wrap.',
    relatedSlugs: ['premium-brick', 'invisible-water', 'premium-paperweight'],
    accentNote: 'As tough as it looks—until touched by steel.'
  },
  {
    id: 'prod-27',
    slug: 'unwired-headphones',
    sku: 'USL-027-HDP',
    name: 'UNWIRED™ HEADPHONES',
    subtitle: 'Studio CNC aluminum cans with zero drivers, zero Bluetooth, and zero audio.',
    price: 16999,
    category: 'Silent Tech',
    collectionId: 'silent-tech',
    availabilityLabel: 'Fictional Demo Edition — Pure Passive Silence',
    shortDescription:
      'Heavyweight studio monitoring silhouette stripped of speakers, batteries, microphones, and jacks so nobody speaks to you in open offices.',
    detailedDescription:
      'Active noise cancellation produces subtle electronic hiss and requires daily USB-C charging. UNWIRED™ HEADPHONES eliminate electronics entirely: machined aluminum earcups filled with dense acoustic memory foam deliver pure 18 dB passive quiet while broadcasting an unmistakable "Do Not Interrupt" aura.',
    whyItExists:
      'For open-plan offices where looking busy matters far more than listening to podcasts.',
    originStory:
      'Created after our creative director wore dead headphones for six months purely to avoid small talk.',
    uselessScore: 93,
    pointlessRating: '4.87 / 5.00 Pointless Stars',
    certificateSerial: 'CERT-USL-HDP-0018',
    image: '/images/products/unwired-headphones.svg',
    motionSignature: 'gyro-sweep',
    angles: [
      { id: 'hdp-main', label: 'Driverless Cans', src: '/images/products/unwired-headphones.svg', caption: 'Machined aluminum cups with blanked ports.' },
      { id: 'hdp-band', label: 'Spring Steel Arch', src: '/images/products/unwired-headphones.svg', caption: 'Acid Lime studio clamping headband.' }
    ],
    specifications: [
      { label: 'Frequency Response', value: '0 Hz – 0 Hz' },
      { label: 'Battery Life', value: 'Infinite (No Battery)' },
      { label: 'Bluetooth Codec', value: 'None' },
      { label: 'Small-Talk Reduction', value: '94% Effective' }
    ],
    materialsAndDimensions: [
      'Cups: Solid CNC 6061 aluminum',
      'Pads: Slow-rebound charcoal lambskin foam',
      'Mass: 390 g'
    ],
    whatsIncluded: [
      '1 × UNWIRED™ HEADPHONES',
      '0 × Audio Cables',
      '1 × Certificate of Acoustic Unavailability'
    ],
    careInstructions: [
      'Nod rhythmically occasionally so coworkers assume deep focus.',
      'Pair with SILENT™ VINYL for total audiophile immersion.'
    ],
    shippingSummary: 'Frontend demo only. Never requires firmware.',
    relatedSlugs: ['silent-vinyl', 'the-silent-alarm', 'decorative-usb-cable'],
    accentNote: 'Zero charging anxiety forever.'
  },
  {
    id: 'prod-28',
    slug: '24k-paperclip',
    sku: 'USL-028-CLP',
    name: '24K™ PAPERCLIP',
    subtitle: 'Oversized solid-gold desk sculpture engineered to bend permanently on sheet one.',
    price: 18999,
    category: 'Void Stationery',
    collectionId: 'void-stationery',
    badge: 'LIMITED EDITION',
    isLimitedEdition: true,
    limitedEditionCount: 'Edition of 99 Soft Gold Loops',
    availabilityLabel: 'Fictional Demo Edition — Zero Spring Tension',
    shortDescription:
      'Architectural 140mm trombone paperclip cast in soft 24k gold alloy that loses its shape immediately if asked to hold two sheets.',
    detailedDescription:
      'Pure 24-karat gold is famously soft and terrible at spring mechanics—which makes it the ideal metal for a luxury paperclip. Resting atop a honed travertine desk block, the 24K™ PAPERCLIP shines brilliantly until you attempt to bind an invoice, at which point it deforms irreversibly.',
    whyItExists:
      'Because a 10-rupee steel clip works well, whereas a ₹18,999 gold one communicates reckless editorial priorities.',
    originStory:
      'Born when a luxury jewellery house asked Shadow Company to design stationery "less practical than a gold toothpick."',
    uselessScore: 96,
    pointlessRating: '4.94 / 5.00 Pointless Stars',
    certificateSerial: 'CERT-USL-CLP-0099',
    image: '/images/products/24k-paperclip.svg',
    motionSignature: 'buoyant-float',
    angles: [
      { id: 'clp-main', label: '24K Trombone Loop', src: '/images/products/24k-paperclip.svg', caption: 'Continuous solid gold loop on travertine.' },
      { id: 'clp-plinth', label: 'Travertine Rest', src: '/images/products/24k-paperclip.svg', caption: 'Milled stone desk dock.' }
    ],
    specifications: [
      { label: 'Max Sheets Held', value: '0 (Deforms at 1)' },
      { label: 'Spring Elasticity', value: 'Soft Plastic Yield' },
      { label: 'Alloy Purity', value: '24K Conceptual Gold Finish' },
      { label: 'Length', value: '140 mm Oversized' }
    ],
    materialsAndDimensions: [
      'Loop: 6mm continuous 24k mirror-gold rod',
      'Block: Honed travertine resting plinth',
      'Dimensions: 140 mm × 42 mm × 18 mm'
    ],
    whatsIncluded: [
      '1 × 24K™ PAPERCLIP',
      '1 × Travertine Desk Plinth',
      '1 × Certificate of Zero Clamping Force'
    ],
    careInstructions: [
      'Admire strictly from afar; keep away from actual paperwork.',
      'Pair with THE NEVERBOOK™.'
    ],
    shippingSummary: 'Frontend demo only. Arrives unbent.',
    relatedSlugs: ['the-neverbook', 'useless-scissors', 'golden-ice'],
    accentNote: 'Less tension than a weekend morning.'
  },
  {
    id: 'prod-29',
    slug: 'aero-spoiler-bookend',
    sku: 'USL-029-SPO',
    name: 'AERO™ SPOILER BOOKEND',
    subtitle: 'Full-carbon swan-neck Formula rear wing generating 0.00 N downforce on stationery.',
    price: 19999,
    category: 'Motorsport Absurdia',
    collectionId: 'motorsport-absurdia',
    badge: 'LIMITED EDITION',
    isNewArrival: true,
    isLimitedEdition: true,
    limitedEditionCount: 'Edition of 60 Wind-Tunnel Wings',
    availabilityLabel: 'Fictional Demo Edition — 0.00 N Stationary Lift',
    shortDescription:
      'Dual-element 2×2 twill carbon-fiber rear wing bolted via machined aluminum swan-neck pylons onto a honed travertine plinth.',
    detailedDescription:
      'In Grand Prix paddock engineering, a dual-element DRS rear wing bends airflow at 320 km/h. Mounted permanently inside your study on honed travertine, the AERO™ SPOILER BOOKEND produces 0.00 Newtons of downforce while looking alarmingly fast next to unread architecture monographs.',
    whyItExists:
      'Because ordinary brass bookends lack DRS endplates, Acid Lime aerodynamic strakes, and tunnel-tested wind arrogance.',
    originStory:
      'Decommissioned after an aerodynamicist accidentally installed a rear wing backwards in an editorial meeting room.',
    uselessScore: 97,
    pointlessRating: '4.96 / 5.00 Pointless Stars',
    certificateSerial: 'CERT-USL-SPO-0060',
    image: '/images/products/aero-spoiler-bookend.svg',
    motionSignature: 'orbital-spin',
    angles: [
      { id: 'spo-main', label: 'Swan-Neck Profile', src: '/images/products/aero-spoiler-bookend.svg', caption: 'Carbon mainplane, upper DRS flap & lime strakes.' },
      { id: 'spo-pylon', label: 'Travertine Plinth', src: '/images/products/aero-spoiler-bookend.svg', caption: 'Bead-blasted aluminum pylons on stone.' }
    ],
    specifications: [
      { label: 'Peak Downforce @ 0 km/h', value: '0.00 N' },
      { label: 'DRS Activation Angle', value: 'Permanently Locked' },
      { label: 'Shell Layup', value: '2×2 Autoclave Twill Carbon' },
      { label: 'Span', value: '320 mm Desktop Width' }
    ],
    materialsAndDimensions: [
      'Wing Foil: Clearcoated 2×2 twill carbon composite',
      'Pylons: CNC 6061 aluminum swan-neck uprights',
      'Base: Honed Roman travertine block (1.85 kg)'
    ],
    whatsIncluded: [
      '1 × AERO™ SPOILER BOOKEND',
      '1 × Zero-Drag Wind Tunnel Certificate',
      '1 × Travertine Presentation Block'
    ],
    careInstructions: [
      'Dust leading edge with microfiber at 0 km/h.',
      'Pairs aggressively with FULL WET™ TYRE.'
    ],
    shippingSummary: 'Frontend demo only. Zero aerodynamic load.',
    relatedSlugs: ['full-wet-tyre', 'the-pitwall-wheel', 'zero-lap-helmet'],
    accentNote: 'Built for stationery exceeding 0 km/h.'
  },
  {
    id: 'prod-30',
    slug: 'inkless-fountain-pen',
    sku: 'USL-030-PEN',
    name: 'INKLESS™ FOUNTAIN PEN',
    subtitle: 'Hand-turned black resin barrel fitted with a solid unsplit 24K gold nib & dry inkwell.',
    price: 13499,
    category: 'Void Stationery',
    collectionId: 'void-stationery',
    badge: 'LIMITED EDITION',
    isNewArrival: true,
    isLimitedEdition: true,
    limitedEditionCount: 'Edition of 150 Unsplit Nibs',
    availabilityLabel: 'Fictional Demo Edition — 0.00 mL Ink Capacity',
    shortDescription:
      'Classical piston-style cigar silhouette machined from obsidian acrylic with a slit-free solid 24K gold nib that leaves zero marks.',
    detailedDescription:
      'Traditional fountain pens demand messy ink bottles, clogged feeds, and daily maintenance. INKLESS™ removes the nib slit, ink channel, and converter altogether—pairing a gleaming solid 24K gold point with a sculptural hollowed optical-glass inkwell filled strictly with ambient oxygen.',
    whyItExists:
      'For high-stakes boardrooms where gesturing decisively over contracts matters infinitely more than signing anything binding.',
    originStory:
      'Requested by a collector who loved fountain pen silhouettes on walnut desks but despised all paperwork.',
    uselessScore: 96,
    pointlessRating: '4.93 / 5.00 Pointless Stars',
    certificateSerial: 'CERT-USL-PEN-0150',
    image: '/images/products/inkless-fountain-pen.svg',
    motionSignature: 'tactile-snap',
    angles: [
      { id: 'pen-main', label: 'Obsidian Barrel & Gold Nib', src: '/images/products/inkless-fountain-pen.svg', caption: 'Mirror black acrylic with solid unsplit 24k nib.' },
      { id: 'pen-well', label: 'Dry Crystal Inkwell', src: '/images/products/inkless-fountain-pen.svg', caption: 'Machined crystal desk rest with zero ink.' }
    ],
    specifications: [
      { label: 'Ink Feed Slit', value: 'None (Solid Unsplit 24K)' },
      { label: 'Line Width', value: '0.00 mm Invisible' },
      { label: 'Reservoir Volume', value: '0.00 mL Optical Cavity' },
      { label: 'Weight (With Well)', value: '410 g Total Presence' }
    ],
    materialsAndDimensions: [
      'Barrel: Piano-polished obsidian acrylic resin',
      'Nib & Rings: Solid brushed 24k gold trim',
      'Dock: Beveled lead-crystal dry inkwell block'
    ],
    whatsIncluded: [
      '1 × INKLESS™ FOUNTAIN PEN',
      '1 × Empty Crystal Inkwell Rest',
      '1 × Certificate of Non-Binding Signature'
    ],
    careInstructions: [
      'Dip ceremoniously into dry crystal inkwell before empty pages.',
      'Pair exclusively with THE NEVERBOOK™ or UNFINISHED NOTEBOOK.'
    ],
    shippingSummary: 'Frontend demo only. Guaranteed zero leaks forever.',
    relatedSlugs: ['the-neverbook', 'unfinished-notebook', '24k-paperclip'],
    accentNote: 'Signs anything with zero legal trace.'
  }
]
