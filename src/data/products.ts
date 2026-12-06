import type { Product, ProductCategory } from '../types'

interface ExtraProductSeed {
  num: number
  slug: string
  sku: string
  name: string
  subtitle: string
  price: number
  category: ProductCategory
  collectionId: string
  badge?: Product['badge']
  isNewArrival?: boolean
  isBestSeller?: boolean
  isLimitedEdition?: boolean
  limitedEditionCount?: string
  shortDescription: string
  whyItExists: string
  originStory: string
  uselessScore: number
  specLabel: string
  specValue: string
  material: string
  dimensions: string
  accentNote: string
  relatedSlugs: string[]
}

const CORE_TWELVE: Product[] = [
  {
    id: 'prod-01',
    slug: 'premium-brick',
    sku: 'USL-001-BRK',
    name: 'Premium Brick',
    subtitle: 'Architectural inertia, kiln-fired in total silence.',
    price: 9999,
    category: 'Architectural Weight',
    collectionId: 'architectural-weight',
    badge: 'BEST SELLER',
    isBestSeller: true,
    availabilityLabel: 'Fictional Demo Edition — Always in Existential Stock',
    shortDescription:
      'A single, hand-inspected kiln-fired clay monolith engineered to remain exactly where you place it.',
    detailedDescription:
      'Meticulously quarried from non-strategic alluvial clay and fired for 72 hours until it achieves complete moral neutrality. The USELESS™ Premium Brick performs zero computational tasks, sends zero notifications, and refuses to pair with Bluetooth.',
    whyItExists:
      'Modern objects demand your attention. A brick asks nothing of you except structural respect and occasional dusting.',
    originStory:
      'Discovered behind a brutalist archive in Chandigarh during an afternoon when our lead curator refused to open his laptop.',
    uselessScore: 98,
    pointlessRating: '4.98 / 5.00 Pointless Stars',
    certificateSerial: 'CERT-USL-BRK-0991',
    image: '/images/products/premium-brick.jpg',
    angles: [
      { id: 'brick-front', label: 'Monolith Elevation', src: '/images/products/premium-brick.jpg', caption: 'Front studio elevation on warm travertine plinth.' },
      { id: 'brick-detail', label: 'Porous Micro-Texture', src: '/images/products/premium-brick.jpg', caption: 'Close inspection of kiln-baked clay grain.', filterClass: 'scale-125 contrast-110' },
      { id: 'brick-nocturne', label: 'Chiaroscuro Study', src: '/images/products/premium-brick.jpg', caption: 'Low-key gallery lighting study.', filterClass: 'brightness-75 contrast-125 saturate-50' },
      { id: 'brick-blueprint', label: 'Archival Negative', src: '/images/products/premium-brick.jpg', caption: 'Archival contact sheet inspection.', filterClass: 'grayscale contrast-125' }
    ],
    specifications: [
      { label: 'Computational Power', value: '0.00 GHz' },
      { label: 'Battery Life', value: 'Infinite (No Battery)' },
      { label: 'Mass', value: '2.45 kg of Pure Stubbornness' },
      { label: 'Connectivity', value: 'Gravity Only' },
      { label: 'Firmware Version', value: 'Clay v1.0 (Never Updates)' }
    ],
    materialsAndDimensions: [
      'Material: High-density mineral clay with hand-chamfered edges',
      'Dimensions: 215 mm × 102.5 mm × 65 mm',
      'Finish: Scorched charcoal-to-terracotta mineral slip'
    ],
    whatsIncluded: [
      '1 × USELESS™ Premium Brick',
      '1 × Travertine Display Plinth (conceptual)',
      '1 × Numbered Certificate of Certified Uselessness'
    ],
    careInstructions: [
      'Do not water; it will not sprout.',
      'Wipe lightly with a dry museum microfiber cloth.'
    ],
    shippingSummary: 'Frontend demonstration only. Ships conceptually in an unnecessarily large museum crate.',
    relatedSlugs: ['premium-paperweight', 'luxury-air-box', 'bottled-silence'],
    accentNote: 'Will outlast every device you currently own.'
  },
  {
    id: 'prod-02',
    slug: 'invisible-water',
    sku: 'USL-002-H2O',
    name: 'Invisible Water',
    subtitle: 'Hydration-free clarity inside hand-blown borosilicate.',
    price: 4999,
    category: 'Atmospheric Goods',
    collectionId: 'atmospheric-goods',
    badge: 'NEW ARRIVAL',
    isNewArrival: true,
    availabilityLabel: 'Fictional Demo Edition — Evaporated Prior to Bottling',
    shortDescription:
      'Zero calories, zero moisture, zero spills. Visually indistinguishable from an empty designer vessel.',
    detailedDescription:
      'Harvested conceptually from clouds that changed their mind before raining, USELESS™ Invisible Water is sealed inside an architectural borosilicate carafe. It solves the greatest tragedy of hydration: wetness.',
    whyItExists: 'Water spills on keyboards. Invisible Water never betrays your electronics or your linen tablecloth.',
    originStory: 'Born after a studio intern forgot to refill the carafe before a luxury tableware shoot.',
    uselessScore: 99,
    pointlessRating: '4.99 / 5.00 Pointless Stars',
    certificateSerial: 'CERT-USL-H2O-0412',
    image: '/images/products/invisible-water.svg',
    angles: [
      { id: 'water-main', label: 'Refractive Study', src: '/images/products/invisible-water.svg', caption: 'Borosilicate carafe refracting studio light.' },
      { id: 'water-neck', label: 'Optical Rim', src: '/images/products/invisible-water.svg', caption: 'Precision-cut pouring lip holding back nothing.', filterClass: 'scale-125 brightness-105' },
      { id: 'water-caustic', label: 'Evening Caustics', src: '/images/products/invisible-water.svg', caption: 'Warm amber gallery illumination.', filterClass: 'sepia-[.22] contrast-115' }
    ],
    specifications: [
      { label: 'Moisture Content', value: '0.00% RH' },
      { label: 'pH Level', value: 'Philosophically Neutral' },
      { label: 'Volume', value: '750 ml of Unbothered Air' },
      { label: 'Spill Risk', value: 'Mathematically Zero' }
    ],
    materialsAndDimensions: [
      'Vessel: 3.3 Lab-grade hand-blown borosilicate glass',
      'Dimensions: 260 mm height × 92 mm diameter',
      'Stopper: Ground glass seal'
    ],
    whatsIncluded: [
      '1 × Architectural Borosilicate Carafe',
      '750 ml (approx.) of certified Invisible Water',
      '1 × Embossed Certificate of Non-Hydration'
    ],
    careInstructions: [
      'Do not fill with ordinary tap water; it ruins the illusion.',
      'Polish exterior glass with lint-free cotton.'
    ],
    shippingSummary: 'Frontend demo item. Weighs noticeably less than expected.',
    relatedSlugs: ['bottled-silence', 'premium-nothing-jar', 'luxury-air-box'],
    accentNote: 'Approved by 0 out of 10 nutritionists.'
  },
  {
    id: 'prod-03',
    slug: 'luxury-air-box',
    sku: 'USL-003-AIR',
    name: 'Luxury Air Box',
    subtitle: 'Curated negative space suspended in anodized obsidian.',
    price: 14999,
    category: 'Atmospheric Goods',
    collectionId: 'atmospheric-goods',
    badge: 'OBJECT OF THE MONTH',
    isBestSeller: true,
    isLimitedEdition: true,
    limitedEditionCount: 'Edition of 250 Fictional Units',
    availabilityLabel: 'Fictional Demo Edition — Object of the Month',
    shortDescription:
      'Our flagship spatial sculpture: four CNC-milled aluminum walls protecting 1,000 cubic centimeters of absolute stillness.',
    detailedDescription:
      'CNC-machined from aerospace-grade aluminum, finished in deep satin obsidian, and fitted with low-iron museum glass panes lined with surgical Acid Lime edges. Inside sits undisturbed room-temperature air.',
    whyItExists: 'To remind you that even an empty cube becomes priceless when chamfered to 0.05 mm tolerances.',
    originStory: 'Originally engineered as a protective housing for a prototype we later canceled.',
    uselessScore: 100,
    pointlessRating: '5.00 / 5.00 Pointless Stars',
    certificateSerial: 'CERT-USL-AIR-0001',
    image: '/images/products/luxury-air-box.jpg',
    angles: [
      { id: 'air-hero', label: 'Dark Gallery Pedestal', src: '/images/products/luxury-air-box.jpg', caption: 'Flagship perspective under surgical rim lighting.' },
      { id: 'air-corner', label: 'Chamfer Joinery', src: '/images/products/luxury-air-box.jpg', caption: 'Precision anodized aluminum corner tolerances.', filterClass: 'scale-125 contrast-115' },
      { id: 'air-archive', label: 'Monochrome Study', src: '/images/products/luxury-air-box.jpg', caption: 'High-contrast archival plate.', filterClass: 'grayscale contrast-125' }
    ],
    specifications: [
      { label: 'Internal Contents', value: '1,000 cm³ Ambient Nothing' },
      { label: 'Tolerance', value: '±0.05 mm CNC Milled' },
      { label: 'Glass Clarity', value: '99.2% Anti-Reflective Optical' },
      { label: 'Purpose Index', value: '0.00%' }
    ],
    materialsAndDimensions: [
      'Frame: 6061-T6 Anodized Obsidian Aluminum',
      'Panels: Low-iron smoked optical museum glass',
      'Dimensions: 140 mm × 140 mm × 140 mm'
    ],
    whatsIncluded: [
      '1 × Luxury Air Box (pre-filled with studio air)',
      '1 × Laser-etched Acid Lime serial plaque',
      '1 × White cotton curator gloves'
    ],
    careInstructions: [
      'Handle exclusively with pretentious slowness.',
      'Do not open; replacement studio air cannot be downloaded.'
    ],
    shippingSummary: 'Demo checkout only. Packaged inside an equally serene black display sleeve.',
    relatedSlugs: ['premium-nothing-jar', 'bottled-silence', 'premium-brick'],
    accentNote: 'Contains 100% authentic stillness.'
  },
  {
    id: 'prod-04',
    slug: 'unfinished-notebook',
    sku: 'USL-004-NTB',
    name: 'Unfinished Notebook',
    subtitle: '192 blank cotton pages bound strictly for ideas you will abandon.',
    price: 2999,
    category: 'Void Stationery',
    collectionId: 'void-stationery',
    badge: 'NEW ARRIVAL',
    isNewArrival: true,
    availabilityLabel: 'Fictional Demo Edition — Perpetually Unwritten',
    shortDescription:
      'Bound in raw Belgian linen with exposed Smyth-sewn binding so your procrastination looks architectural.',
    detailedDescription:
      'Features exposed Smyth-sewn binding, 120gsm archival cream cotton paper, and an intentionally unhurried opening spread that invites zero pressure to change your life on page one.',
    whyItExists: 'Because 87% of luxury notebooks remain blank after the first three hopeful pages anyway.',
    originStory: 'A master bookbinder stopped work halfway through a Friday afternoon and never returned.',
    uselessScore: 89,
    pointlessRating: '4.74 / 5.00 Pointless Stars',
    certificateSerial: 'CERT-USL-NTB-0192',
    image: '/images/products/unfinished-notebook.jpg',
    angles: [
      { id: 'nb-open', label: 'Flatlay Spread', src: '/images/products/unfinished-notebook.jpg', caption: 'Raw Belgian linen and untouched cotton leaves.' },
      { id: 'nb-paper', label: '120gsm Grain', src: '/images/products/unfinished-notebook.jpg', caption: 'Macro grain of unruled cream paper.', filterClass: 'scale-125 brightness-105' },
      { id: 'nb-shadow', label: 'Afternoon Light', src: '/images/products/unfinished-notebook.jpg', caption: 'Raking studio shadow across open spread.', filterClass: 'contrast-120 brightness-90' }
    ],
    specifications: [
      { label: 'Page Count', value: '192 Unfinished Pages' },
      { label: 'Ruling', value: 'Pure Void (Unruled)' },
      { label: 'Completion Rate', value: 'Recommended 0–2%' },
      { label: 'Paper Weight', value: '120 gsm Acid-Free Cotton' }
    ],
    materialsAndDimensions: [
      'Cover: Unbleached Belgian raw bookcloth over 3mm greyboard',
      'Paper: Munken Pure 120 gsm archival cream',
      'Dimensions: 165 mm × 235 mm × 22 mm'
    ],
    whatsIncluded: [
      '1 × USELESS™ Unfinished Notebook',
      '1 × Bookmark ribbon (pre-placed at page 1)',
      '1 × Certificate of Creative Deferral'
    ],
    careInstructions: [
      'Write at most three profound words on page 1, then leave closed for six months.'
    ],
    shippingSummary: 'Frontend demonstration item. Arrives ready to inspire guilt-free inaction.',
    relatedSlugs: ['self-erasing-pen', 'luxury-empty-frame', 'premium-paperweight'],
    accentNote: 'Best paired with a pen that has run out of ink.'
  },
  {
    id: 'prod-05',
    slug: 'invisible-umbrella',
    sku: 'USL-005-UMB',
    name: 'Invisible Umbrella',
    subtitle: 'Full architectural silhouette. Zero weather resistance.',
    price: 6499,
    category: 'Atmospheric Goods',
    collectionId: 'atmospheric-goods',
    badge: 'LIMITED EDITION',
    isLimitedEdition: true,
    limitedEditionCount: 'Edition of 100 Rainless Units',
    availabilityLabel: 'Fictional Demo Edition — Fair-Weather Approved',
    shortDescription:
      'Sculptural matte-black J-hook handle and delicate transparent glass ribs engineered to let every raindrop pass freely.',
    detailedDescription:
      'Preserves the noble ritual of carrying an umbrella without interfering with precipitation. Featuring a matte black shaft, sculpted J-hook handle, and optical polycarbonate wireframe ribs with zero opaque fabric canopy.',
    whyItExists: 'So you can look exquisitely prepared in drizzle while remaining philosophically wet.',
    originStory: 'Inspired by an architectural sketch where the draftsman forgot to draw the fabric layer.',
    uselessScore: 97,
    pointlessRating: '4.95 / 5.00 Pointless Stars',
    certificateSerial: 'CERT-USL-UMB-0308',
    image: '/images/products/invisible-umbrella.jpg',
    angles: [
      { id: 'umb-main', label: 'Canopy Absence', src: '/images/products/invisible-umbrella.jpg', caption: 'Suspended glass wireframe ribs with matte black handle.' },
      { id: 'umb-rib', label: 'Joint Mechanics', src: '/images/products/invisible-umbrella.jpg', caption: 'Detail of transparent glass-polymer ribs.', filterClass: 'scale-125 contrast-110' },
      { id: 'umb-mono', label: 'Monochrome Silhouette', src: '/images/products/invisible-umbrella.jpg', caption: 'Architectural study in shadow.', filterClass: 'grayscale contrast-125' }
    ],
    specifications: [
      { label: 'Rain Protection', value: '0.00% (100% Breathable)' },
      { label: 'Wind Resistance', value: 'Passes Straight Through' },
      { label: 'Rib Count', value: '8 Sculptural Glass Ribs + 8 Struts' },
      { label: 'Drying Time', value: 'Instantaneous' }
    ],
    materialsAndDimensions: [
      'Handle: Matte black lacquered ash J-hook',
      'Ribs: Optical polycarbonate glass-rod filaments',
      'Open Span: 980 mm of pure air'
    ],
    whatsIncluded: [
      '1 × Invisible Umbrella',
      '1 × Canvas slip sleeve (ironically waterproof)',
      '1 × Fictional Warranty Against Dryness'
    ],
    careInstructions: ['Open indoors without fear of superstition.'],
    shippingSummary: 'Frontend demo only. Ships folded in sleek matte tube.',
    relatedSlugs: ['invisible-water', 'waterproof-sponge', 'luxury-air-box'],
    accentNote: 'Aerodynamically immune to gusts.'
  },
  {
    id: 'prod-06',
    slug: 'premium-nothing-jar',
    sku: 'USL-006-JAR',
    name: 'Premium Nothing Jar',
    subtitle: 'Apothecary-grade optical crystal preserving unspoiled vacancy.',
    price: 3499,
    category: 'Atmospheric Goods',
    collectionId: 'atmospheric-goods',
    badge: 'BEST SELLER',
    isBestSeller: true,
    availabilityLabel: 'Fictional Demo Edition — Freshly Emptied',
    shortDescription:
      'Hermetically wax-sealed optical crystal jar filled to the brim with certified, unrefined nothing.',
    detailedDescription:
      'Blown from thick lead-free optical crystal, rinsed with purified imagination, and sealed beneath a matte obsidian beeswax cap.',
    whyItExists: 'Minimalism reaches its logical summit when even the jar contains nothing.',
    originStory: 'Created for clients who loved our packaging far more than any physical object inside.',
    uselessScore: 96,
    pointlessRating: '4.92 / 5.00 Pointless Stars',
    certificateSerial: 'CERT-USL-JAR-0774',
    image: '/images/products/premium-nothing-jar.svg',
    angles: [
      { id: 'jar-main', label: 'Apothecary Profile', src: '/images/products/premium-nothing-jar.svg', caption: 'Hand-blown optical crystal with obsidian wax seal.' },
      { id: 'jar-seal', label: 'Wax Seal Macro', src: '/images/products/premium-nothing-jar.svg', caption: 'Matte black cap detail.', filterClass: 'scale-125 contrast-115' }
    ],
    specifications: [
      { label: 'Net Weight', value: '0 g (Contents) / 620 g (Jar)' },
      { label: 'Seal Type', value: 'Obsidian Beeswax Stopper' },
      { label: 'Shelf Life', value: 'Eternity' }
    ],
    materialsAndDimensions: [
      'Body: Hand-blown lead-free optical crystal',
      'Cap: Turned beechwood dipped in matte obsidian wax',
      'Dimensions: 145 mm × 88 mm'
    ],
    whatsIncluded: [
      '1 × Premium Nothing Jar',
      '1 × Pre-installed batch of Fresh Nothing',
      '1 × Archival Certificate of Vacancy'
    ],
    careInstructions: ['Do not break seal unless experiencing an existential emergency.'],
    shippingSummary: 'Frontend demo only. Packed in shock-absorbent foam to protect the void.',
    relatedSlugs: ['bottled-silence', 'pocket-sized-nothing', 'luxury-air-box'],
    accentNote: 'Gluten-free, vegan, zero-calorie void.'
  },
  {
    id: 'prod-07',
    slug: 'decorative-usb-cable',
    sku: 'USL-007-USB',
    name: 'Decorative USB Cable',
    subtitle: 'Braided obsidian-and-gold cord ending in two solid, pinless brass caps.',
    price: 2499,
    category: 'Silent Tech',
    collectionId: 'silent-tech',
    badge: 'NEW ARRIVAL',
    isNewArrival: true,
    availabilityLabel: 'Fictional Demo Edition — Incompatible With Everything',
    shortDescription:
      'Zero data transfer. Zero power delivery. Designed strictly to coil gracefully across a limestone desk.',
    detailedDescription:
      'Woven in heavyweight matte obsidian and brass-flecked textile and terminated with solid CNC-turned cylindrical brass caps containing zero pins and zero circuitry.',
    whyItExists: 'For clean desk setups that crave the sculptural rhythm of a braided cable without charging anything.',
    originStory: 'Forged after our designer realized he preferred looking at his custom cable completely unplugged.',
    uselessScore: 94,
    pointlessRating: '4.88 / 5.00 Pointless Stars',
    certificateSerial: 'CERT-USL-USB-0519',
    image: '/images/products/decorative-usb-cable.jpg',
    angles: [
      { id: 'usb-coil', label: 'Sculptural Coil', src: '/images/products/decorative-usb-cable.jpg', caption: 'Coiled braided textile with solid brass terminators.' },
      { id: 'usb-plug', label: 'Pinless Brass End', src: '/images/products/decorative-usb-cable.jpg', caption: 'Solid machined brass cylinders—fit zero ports.', filterClass: 'scale-125 contrast-115' }
    ],
    specifications: [
      { label: 'Transfer Speed', value: '0 Gbps (Pure Peace)' },
      { label: 'Wattage', value: '0W Non-Delivery' },
      { label: 'Port Standard', value: 'USB-None' }
    ],
    materialsAndDimensions: [
      'Jacket: Double-braided matte black & gold-flecked textile',
      'Connectors: Solid C36000 cylindrical brass caps',
      'Length: 1,500 mm'
    ],
    whatsIncluded: [
      '1 × Decorative USB Cable',
      '1 × Certificate of Zero Bandwidth'
    ],
    careInstructions: ['Coil artistically near a ceramic espresso cup.'],
    shippingSummary: 'Frontend demo only. Ships neatly coiled in archival tissue.',
    relatedSlugs: ['pre-tangled-earphones', 'unnecessary-button', 'analog-cloud-storage'],
    accentNote: 'Backward incompatible with all past and future devices.'
  },
  {
    id: 'prod-08',
    slug: 'unnecessary-button',
    sku: 'USL-008-BTN',
    name: 'Unnecessary Button',
    subtitle: 'Surgical Acid Lime mechanical click mounted to honed black basalt.',
    price: 5999,
    category: 'Silent Tech',
    collectionId: 'silent-tech',
    badge: 'BEST SELLER',
    isBestSeller: true,
    availabilityLabel: 'Fictional Demo Edition — Clicks Into Oblivion',
    shortDescription:
      'Engineered with a bespoke high-tactile German switch that triggers absolutely nothing upon actuation.',
    detailedDescription:
      'An anodized Acid Lime plunger nested in a precision collar atop a heavy honed volcanic basalt cube and stepped cream plinth. Press it once. Hear a crisp velvet click. Watch nothing happen.',
    whyItExists: 'Pure dopamine of actuation, completely detached from consequence.',
    originStory: 'Built by an industrial switch engineer suffering from burnout.',
    uselessScore: 95,
    pointlessRating: '4.94 / 5.00 Pointless Stars',
    certificateSerial: 'CERT-USL-BTN-0880',
    image: '/images/products/unnecessary-button.jpg',
    angles: [
      { id: 'btn-main', label: 'Hero Actuation', src: '/images/products/unnecessary-button.jpg', caption: 'Anodized #B6F33A dome set in matte basalt.' },
      { id: 'btn-macro', label: 'Bezel Precision', src: '/images/products/unnecessary-button.jpg', caption: 'Zero-gap machined tolerance around collar ring.', filterClass: 'scale-125 contrast-110' }
    ],
    specifications: [
      { label: 'Actuation Force', value: '68g Tactile Crisp' },
      { label: 'Rated Lifespan', value: '50,000,000 Meaningless Clicks' },
      { label: 'Output Signal', value: 'Pure Silence' }
    ],
    materialsAndDimensions: [
      'Cap & Collar: CNC-machined 6061 aluminum in USELESS™ Acid Lime',
      'Chassis: Honed volcanic basalt block on matte cream plinth',
      'Dimensions: 90 mm × 90 mm × 62 mm'
    ],
    whatsIncluded: [
      '1 × Unnecessary Button',
      '1 × Certificate of Non-Triggering'
    ],
    careInstructions: ['Press freely during stressful video calls.'],
    shippingSummary: 'Frontend demo only. Click the live interactive button below.',
    relatedSlugs: ['the-silent-alarm', 'decorative-usb-cable', 'analog-cloud-storage'],
    accentNote: 'Try clicking the live simulator below.'
  },
  {
    id: 'prod-09',
    slug: 'luxury-empty-frame',
    sku: 'USL-009-FRM',
    name: 'Luxury Empty Frame',
    subtitle: 'Museum-grade walnut and brass liner framing pure plastered wall.',
    price: 11999,
    category: 'Architectural Weight',
    collectionId: 'architectural-weight',
    badge: 'LIMITED EDITION',
    isLimitedEdition: true,
    limitedEditionCount: 'Edition of 75 Gallery Frames',
    availabilityLabel: 'Fictional Demo Edition — Art Excluded Intentionally',
    shortDescription:
      '45° mitered oiled walnut frame with continuous brushed brass inner lip celebrating your own bare wall.',
    detailedDescription:
      'Omits glass, matboard, and artwork so you can curate shadows, plaster texture, and silence directly on your interior wall.',
    whyItExists: 'Your drywall deserves museum-grade framing without the distraction of a painting.',
    originStory: 'After an auction house lost a monochrome canvas in transit, critics praised the empty frame.',
    uselessScore: 93,
    pointlessRating: '4.86 / 5.00 Pointless Stars',
    certificateSerial: 'CERT-USL-FRM-0044',
    image: '/images/products/luxury-empty-frame.jpg',
    angles: [
      { id: 'frm-wall', label: 'Wall Installation', src: '/images/products/luxury-empty-frame.jpg', caption: 'Mitered walnut framing warm limewash plaster.' },
      { id: 'frm-corner', label: 'Brass Inner Liner', src: '/images/products/luxury-empty-frame.jpg', caption: '45° mitered corner and continuous brass lip.', filterClass: 'scale-125 contrast-110' }
    ],
    specifications: [
      { label: 'Artwork Included', value: 'None (Your Wall)' },
      { label: 'Glazing', value: 'Open-Air Museum Format' },
      { label: 'Joinery', value: 'Spline-Reinforced 45° Miter' }
    ],
    materialsAndDimensions: [
      'Moulding: Kiln-dried oiled walnut with brushed brass inner lip',
      'Dimensions: 600 mm × 750 mm × 42 mm'
    ],
    whatsIncluded: [
      '1 × Luxury Empty Frame',
      '1 × Concealed French cleat bar'
    ],
    careInstructions: ['Dust top edge monthly; avoid hanging actual prints inside.'],
    shippingSummary: 'Frontend demo only. Arrives with corner protectors around empty air.',
    relatedSlugs: ['one-way-opaque-cube', 'premium-brick', 'indoor-sundial'],
    accentNote: 'Turns any bare wall into a Biennale piece.'
  },
  {
    id: 'prod-10',
    slug: 'the-silent-alarm',
    sku: 'USL-010-ALM',
    name: 'The Silent Alarm',
    subtitle: 'Zero hands, zero numbers, zero sound. Time without urgency.',
    price: 8499,
    category: 'Silent Tech',
    collectionId: 'silent-tech',
    badge: 'NEW ARRIVAL',
    isNewArrival: true,
    availabilityLabel: 'Fictional Demo Edition — Never Rings',
    shortDescription:
      'A recessed matte obsidian drum clock stripped of hands, numerals, and chimes—leaving one calm Acid Lime LED dot.',
    detailedDescription:
      'Stripped of hands, seconds, and audio drivers. Set it for 07:00 AM or eternity; the recessed dial and flush side snooze button silently respect your sleep.',
    whyItExists: 'Because the finest alarm clock is one that lets you wake up when your soul finishes buffering.',
    originStory: 'Designed in 2025 after our founder hid three smart speakers in a linen closet.',
    uselessScore: 96,
    pointlessRating: '4.91 / 5.00 Pointless Stars',
    certificateSerial: 'CERT-USL-ALM-0700',
    image: '/images/products/the-silent-alarm.jpg',
    angles: [
      { id: 'alm-main', label: 'Blank Faceplate', src: '/images/products/the-silent-alarm.jpg', caption: 'Handless obsidian dial with subtle Acid Lime dot.' },
      { id: 'alm-side', label: 'Side Button', src: '/images/products/the-silent-alarm.jpg', caption: 'Flush anodized side snooze actuator.', filterClass: 'scale-125 contrast-115' }
    ],
    specifications: [
      { label: 'Decibel Output', value: '0 dB (Absolute Whisper)' },
      { label: 'Snooze Function', value: 'Permanent' },
      { label: 'Display', value: '1 × Calm Acid Lime Dot' }
    ],
    materialsAndDimensions: [
      'Housing: Bead-blasted anodized black aluminum',
      'Dimensions: 112 mm diameter × 46 mm depth'
    ],
    whatsIncluded: ['1 × The Silent Alarm', '1 × Certificate of Unhurried Living'],
    careInstructions: ['Place beside your bed and sleep until noon.'],
    shippingSummary: 'Frontend demo only. Dispatches whenever it feels ready.',
    relatedSlugs: ['unnecessary-button', 'indoor-sundial', 'solar-powered-nightlight'],
    accentNote: '100% snooze success rate.'
  },
  {
    id: 'prod-11',
    slug: 'pocket-sized-nothing',
    sku: 'USL-011-PKT',
    name: 'Pocket-Sized Nothing',
    subtitle: 'Machined chamfered titanium EDC capsule housing portable emptiness.',
    price: 1999,
    category: 'Void Stationery',
    collectionId: 'void-stationery',
    availabilityLabel: 'Fictional Demo Edition — Pocket Ready',
    shortDescription:
      'Octagonal-chamfered Grade-5 brushed titanium hinged vault lined in matte obsidian velvet.',
    detailedDescription:
      'A precision-machined Grade-5 titanium capsule with three-barrel hinge knuckles and a stepped inner rim engineered to carry 12 cm³ of pure void in your pocket.',
    whyItExists: 'So when asked "What’s in your pocket?", you can dramatically click open a titanium case of nothing.',
    originStory: 'Machined during leftover CNC spindle hours originally booked for luxury watch clasps.',
    uselessScore: 95,
    pointlessRating: '4.89 / 5.00 Pointless Stars',
    certificateSerial: 'CERT-USL-PKT-0111',
    image: '/images/products/pocket-sized-nothing.jpg',
    angles: [
      { id: 'pkt-open', label: 'Open Vault', src: '/images/products/pocket-sized-nothing.jpg', caption: 'Hinged chamfered titanium shell exposing obsidian velvet void.' },
      { id: 'pkt-hinge', label: '3-Barrel Hinge', src: '/images/products/pocket-sized-nothing.jpg', caption: 'Precision micro-detent hinge closure.', filterClass: 'scale-125 contrast-110' }
    ],
    specifications: [
      { label: 'Storage Capacity', value: '12 cm³ Portable Nothing' },
      { label: 'Alloy', value: 'Grade-5 Ti-6Al-4V Titanium' },
      { label: 'TSA Approved', value: 'In All Dimensions' }
    ],
    materialsAndDimensions: [
      'Shell: Brushed Grade-5 Titanium with 45° corner chamfers',
      'Lining: Japanese matte black flocked velvet',
      'Dimensions: 58 mm × 38 mm × 16 mm'
    ],
    whatsIncluded: ['1 × Pocket-Sized Nothing Titanium Case', '1 × Travel-sized sample of Nothing'],
    careInstructions: ['Keep closed in high winds to retain original factory nothing.'],
    shippingSummary: 'Frontend demo only. Fits comfortably in coin pockets.',
    relatedSlugs: ['premium-nothing-jar', 'blank-compass', 'solid-brass-sharpener'],
    accentNote: 'TSA-approved in all dimensions of reality.'
  },
  {
    id: 'prod-12',
    slug: 'premium-paperweight',
    sku: 'USL-012-PWT',
    name: 'Premium Paperweight',
    subtitle: 'Mirror basalt sphere & upright brass halo for an entirely paperless era.',
    price: 4499,
    category: 'Architectural Weight',
    collectionId: 'architectural-weight',
    availabilityLabel: 'Fictional Demo Edition — Zero Paper Required',
    shortDescription:
      'A dense mirror-polished volcanic basalt orb paired with an upright brushed solid brass cylinder ring.',
    detailedDescription:
      'In an era of cloud PDFs, the physical paperweight achieves pure sculptural obsolescence. Paired with a standing solid brass halo ring on textured cream plaster.',
    whyItExists: 'Nothing makes a cloud-based workflow feel more grounded than 1.4 kilograms of polished stone.',
    originStory: 'Conceived when our accountant switched fully to paperless billing.',
    uselessScore: 91,
    pointlessRating: '4.82 / 5.00 Pointless Stars',
    certificateSerial: 'CERT-USL-PWT-0612',
    image: '/images/products/premium-paperweight.jpg',
    angles: [
      { id: 'pwt-main', label: 'Orb & Standing Ring', src: '/images/products/premium-paperweight.jpg', caption: 'Polished volcanic basalt sphere beside upright brass halo.' },
      { id: 'pwt-ref', label: 'Mirror Polish', src: '/images/products/premium-paperweight.jpg', caption: 'Deep mineral sheen under soft museum spot.', filterClass: 'scale-125 contrast-115' }
    ],
    specifications: [
      { label: 'Paper Held', value: '0 Sheets (Paperless Ready)' },
      { label: 'Density', value: '2.9 g/cm³ Volcanic Basalt' },
      { label: 'Digital Sync', value: 'Unsupported' }
    ],
    materialsAndDimensions: [
      'Sphere: Mirror-polished volcanic basalt (82 mm dia.)',
      'Ring: Upright brushed solid brass ring',
      'Total Mass: 1.42 kg'
    ],
    whatsIncluded: ['1 × Basalt Sphere', '1 × Upright Brushed Brass Ring', '1 × Certificate of Gravity'],
    careInstructions: ['Polishes naturally with thoughtful contemplation.'],
    shippingSummary: 'Frontend demo only. Heavily cushioned for zero purpose.',
    relatedSlugs: ['premium-brick', 'gravity-free-weight', 'whispering-gong'],
    accentNote: 'Will firmly hold down invisible invoices.'
  }
]

const EXTRA_SEEDS: ExtraProductSeed[] = [
  {
    num: 13,
    slug: 'bottled-silence',
    sku: 'USL-013-SIL',
    name: 'Bottled Silence',
    subtitle: 'Acoustic-baffled frosted optical vessel preserving 0 dB stillness.',
    price: 5499,
    category: 'Atmospheric Goods',
    collectionId: 'atmospheric-goods',
    badge: 'BEST SELLER',
    isBestSeller: true,
    shortDescription: 'Transparent architectural bottle engineered with heavy glass walls to hold absolute unrecorded quiet.',
    whyItExists: 'Open-plan offices sell noise-canceling headphones; we bottle the silence itself.',
    originStory: 'Captured inside an anechoic chamber at 03:14 AM while everyone held their breath.',
    uselessScore: 99,
    specLabel: 'Acoustic Rating',
    specValue: '0.00 dB Pure Quiet',
    material: 'Frosted & clear optical lead-free crystal + brushed steel collar',
    dimensions: '240 mm height × 82 mm diameter',
    accentNote: 'Re-cork immediately after opening near loud relatives.',
    relatedSlugs: ['invisible-water', 'premium-nothing-jar', 'the-silent-alarm']
  },
  {
    num: 14,
    slug: 'zero-calorie-sugar-cube',
    sku: 'USL-014-SGR',
    name: 'Zero-Calorie Sugar Cube',
    subtitle: 'Hand-lapped pure white alabaster pretending to dissolve in espresso.',
    price: 1499,
    category: 'Atmospheric Goods',
    collectionId: 'atmospheric-goods',
    isNewArrival: true,
    shortDescription: 'Architectural mineral cube cut to exact sugar-cube dimensions—100% insoluble in hot beverages.',
    whyItExists: 'Delivers the visual elegance of afternoon tea without altering flavor or blood glucose.',
    originStory: 'A sculptor accidentally dropped marble offcuts beside a sugar bowl.',
    uselessScore: 92,
    specLabel: 'Glycemic Index',
    specValue: '0 (Pure Mineral)',
    material: 'Honed matte Carrara marble',
    dimensions: '18 mm × 18 mm × 18 mm',
    accentNote: 'Do not attempt to chew.',
    relatedSlugs: ['invisible-water', 'premium-brick', 'waterproof-sponge']
  },
  {
    num: 15,
    slug: 'non-stick-tape',
    sku: 'USL-015-TPE',
    name: 'Non-Stick Adhesive Tape',
    subtitle: 'Heavy brushed steel dispenser loaded with zero-tack ribbon.',
    price: 1899,
    category: 'Void Stationery',
    collectionId: 'void-stationery',
    shortDescription: 'Tears cleanly with a serrated blade and refuses to adhere to paper, cardboard, or commitment.',
    whyItExists: 'Sometimes you want the sound of ripping tape without fastening anything together.',
    originStory: 'Quality control accidentally omitted the adhesive coating on 4,000 meters of studio tape.',
    uselessScore: 94,
    specLabel: 'Adhesion Strength',
    specValue: '0.00 N / 25 mm',
    material: 'Brushed 304 stainless dispenser + PTFE zero-tack film',
    dimensions: '140 mm × 62 mm × 74 mm',
    accentNote: 'Leaves zero sticky residue—guaranteed.',
    relatedSlugs: ['unfinished-notebook', 'solid-brass-sharpener', 'self-erasing-pen']
  },
  {
    num: 16,
    slug: 'analog-cloud-storage',
    sku: 'USL-016-CLD',
    name: 'Analog Cloud Storage',
    subtitle: 'Solid CNC-milled 10 TB aluminum block with zero ports or memory.',
    price: 7999,
    category: 'Silent Tech',
    collectionId: 'silent-tech',
    badge: 'LIMITED EDITION',
    isLimitedEdition: true,
    limitedEditionCount: 'Edition of 150 Offline Blocks',
    shortDescription: 'Un-hackable physical storage drive milled from solid billet aluminum with zero flash chips.',
    whyItExists: 'Your files cannot be leaked if the drive physically lacks capacity to store them.',
    originStory: 'Inspired by enterprise cybersecurity teams demanding air-gapped backups.',
    uselessScore: 97,
    specLabel: 'Capacity',
    specValue: '0 Bytes (Engraved 10 TB)',
    material: 'Bead-blasted 6061 anodized aluminum + Acid Lime status LED (painted)',
    dimensions: '115 mm × 72 mm × 18 mm',
    accentNote: '100% immune to ransomware.',
    relatedSlugs: ['decorative-usb-cable', 'unnecessary-button', 'the-silent-alarm']
  },
  {
    num: 17,
    slug: 'gravity-free-weight',
    sku: 'USL-017-WGT',
    name: 'Gravity-Free Featherweight',
    subtitle: 'Hollow magnesium-alloy dumbbell weighing a heroic 42 grams.',
    price: 3999,
    category: 'Architectural Weight',
    collectionId: 'architectural-weight',
    isNewArrival: true,
    shortDescription: 'Brutalist barbell geometry engineered for effortless 1,000-rep existential workouts.',
    whyItExists: 'All the aesthetic discipline of a home gym with zero muscle soreness.',
    originStory: 'Built for creatives who own sleek workout mats solely as room decor.',
    uselessScore: 90,
    specLabel: 'Resistance Mass',
    specValue: '42 Grams Total',
    material: 'Hollow anodized magnesium + Acid Lime knurl ring',
    dimensions: '240 mm length × 86 mm bell diameter',
    accentNote: 'May float slightly in enthusiastic drafts.',
    relatedSlugs: ['premium-paperweight', 'premium-brick', 'whispering-gong']
  },
  {
    num: 18,
    slug: 'pre-cracked-vase',
    sku: 'USL-018-VAS',
    name: 'Pre-Cracked Ceramic Vase',
    subtitle: 'Architectural porcelain vessel engineered with an open bottom.',
    price: 8999,
    category: 'Architectural Weight',
    collectionId: 'architectural-weight',
    badge: 'LIMITED EDITION',
    isLimitedEdition: true,
    limitedEditionCount: 'Edition of 80 Open Vessels',
    shortDescription: 'Hand-cast matte porcelain silhouette featuring an intentional brass-lined crack and open base.',
    whyItExists: 'Wabi-sabi skips straight to the end by arriving pre-compromised.',
    originStory: 'A kiln mishap created a flaw so balanced we cast an entire edition around it.',
    uselessScore: 91,
    specLabel: 'Water Retention',
    specValue: '0 Seconds',
    material: 'Unglazed architectural porcelain + kintsugi brass seam',
    dimensions: '280 mm height × 118 mm diameter',
    accentNote: 'Strictly for dried twigs or invisible water.',
    relatedSlugs: ['invisible-water', 'luxury-empty-frame', 'premium-brick']
  },
  {
    num: 19,
    slug: 'soundproof-megaphone',
    sku: 'USL-019-MEG',
    name: 'Soundproof Megaphone',
    subtitle: 'Matte obsidian acoustic horn packed solid with velvet baffling.',
    price: 6999,
    category: 'Silent Tech',
    collectionId: 'silent-tech',
    shortDescription: 'Shout passionately into the brass mouthpiece and let internal baffles swallow every decibel.',
    whyItExists: 'Gives public opinions the dignity of brass amplification followed by total silence.',
    originStory: 'Tested at a company town hall where management wanted louder feedback without hearing it.',
    uselessScore: 95,
    specLabel: 'Acoustic Gain',
    specValue: '-32 dB Attenuation',
    material: 'Spun matte black aluminum cone + solid acoustic core',
    dimensions: '290 mm length × 175 mm bell',
    accentNote: 'Ideal for quiet protests.',
    relatedSlugs: ['bottled-silence', 'the-silent-alarm', 'unnecessary-button']
  },
  {
    num: 20,
    slug: 'anti-magnifying-glass',
    sku: 'USL-020-MAG',
    name: 'Anti-Magnifying Glass',
    subtitle: 'Walnut & solid brass inspection loupe fitted with 1.0× flat glass.',
    price: 4299,
    category: 'Void Stationery',
    collectionId: 'void-stationery',
    shortDescription: 'Allows you to lean dramatically over contracts and inspect fine print at its exact original size.',
    whyItExists: 'Looking detective-chic should never require optical distortion.',
    originStory: 'Our optician accidentally installed ordinary window pane glass into a luxury brass bezel.',
    uselessScore: 93,
    specLabel: 'Magnification',
    specValue: '1.00× (Zero Zoom)',
    material: 'Turned walnut handle + brushed brass rim + flat sapphire glass',
    dimensions: '210 mm length × 88 mm lens',
    accentNote: 'Makes small text look identically small.',
    relatedSlugs: ['unfinished-notebook', 'blank-compass', 'luxury-empty-frame']
  },
  {
    num: 21,
    slug: 'solar-powered-nightlight',
    sku: 'USL-021-SUN',
    name: 'Solar-Powered Nightlight',
    subtitle: 'Minimalist sconce wired to shine strictly during direct noon sunlight.',
    price: 5299,
    category: 'Silent Tech',
    collectionId: 'silent-tech',
    isNewArrival: true,
    shortDescription: 'Omits any battery storage so the Acid Lime halo illuminates only when your room is already bright.',
    whyItExists: 'An honest solar device with zero energy hoarding.',
    originStory: 'Engineered by forgetting the lithium battery cell on the bill of materials.',
    uselessScore: 96,
    specLabel: 'Nocturnal Output',
    specValue: '0.00 Lumens at Night',
    material: 'Anodized aluminum cylinder + monocrystalline top panel',
    dimensions: '135 mm height × 78 mm diameter',
    accentNote: 'Shuts off politely at dusk.',
    relatedSlugs: ['the-silent-alarm', 'indoor-sundial', 'unnecessary-button']
  },
  {
    num: 22,
    slug: 'waterproof-sponge',
    sku: 'USL-022-SPG',
    name: 'Waterproof Sponge',
    subtitle: 'Superhydrophobic architectural block that repels every drop.',
    price: 2199,
    category: 'Atmospheric Goods',
    collectionId: 'atmospheric-goods',
    shortDescription: 'Porous sculptural form sealed in ceramic hydrophobic coating so spills bounce smoothly onto the floor.',
    whyItExists: 'A sponge that refuses to get soggy keeps its crisp studio geometry forever.',
    originStory: 'Discovered while applying stone sealer to the wrong prop on set.',
    uselessScore: 94,
    specLabel: 'Absorption Rate',
    specValue: '0.00 ml / Hour',
    material: 'Open-cell ceramic foam treated in fluoropolymer sheen',
    dimensions: '125 mm × 82 mm × 46 mm',
    accentNote: 'Pair with Invisible Water for maximum dryness.',
    relatedSlugs: ['invisible-water', 'invisible-umbrella', 'zero-calorie-sugar-cube']
  },
  {
    num: 23,
    slug: 'solid-brass-sharpener',
    sku: 'USL-023-SHP',
    name: 'Pinless Pencil Sharpener',
    subtitle: 'Solid machined architectural brass prism with zero blade and zero bore.',
    price: 3299,
    category: 'Void Stationery',
    collectionId: 'void-stationery',
    shortDescription: 'Heavy hexagonal brass geometry mimicking a drafting sharpener while remaining completely solid.',
    whyItExists: 'Keeps graphite tips respectfully blunt.',
    originStory: 'CNC milled halfway before the boring bar snapped—and looked far nobler solid.',
    uselessScore: 92,
    specLabel: 'Blade Count',
    specValue: '0 Blades (Solid Brass)',
    material: 'C36000 Architectural Brushed Brass',
    dimensions: '48 mm × 34 mm × 26 mm',
    accentNote: 'Never produces wood shavings on your desk.',
    relatedSlugs: ['unfinished-notebook', 'self-erasing-pen', 'non-stick-tape']
  },
  {
    num: 24,
    slug: 'one-way-opaque-cube',
    sku: 'USL-024-MIR',
    name: 'One-Way Opaque Mirror',
    subtitle: 'Double-sided matte obsidian vanity slab reflecting zero ego.',
    price: 9499,
    category: 'Architectural Weight',
    collectionId: 'architectural-weight',
    isBestSeller: true,
    shortDescription: 'A walnut-cradled tabletop slab finished in ultra-matte carbon light trap with 0% reflectivity.',
    whyItExists: 'Lets you stand before a mirror without confronting your reflection.',
    originStory: 'Conceived for studio mornings before espresso.',
    uselessScore: 95,
    specLabel: 'Reflectivity',
    specValue: '0.4% Matte Carbon',
    material: 'Carbon-anodized plate + oiled walnut stand',
    dimensions: '220 mm × 310 mm × 48 mm',
    accentNote: 'Universally flattering in all lighting.',
    relatedSlugs: ['luxury-empty-frame', 'premium-paperweight', 'premium-brick']
  },
  {
    num: 25,
    slug: 'pre-tangled-earphones',
    sku: 'USL-025-EAR',
    name: 'Pre-Tangled Earphones',
    subtitle: 'Sculptural braided cord permanently fused into an artistic Gordian knot.',
    price: 3799,
    category: 'Silent Tech',
    collectionId: 'silent-tech',
    shortDescription: 'Solid turned brass earbuds linked by a lacquered, un-untangleable knot with no audio driver.',
    whyItExists: 'Saves you the ten minutes it normally takes your pocket to tangle wired earphones.',
    originStory: 'Cast directly from an intern’s backpack pocket.',
    uselessScore: 96,
    specLabel: 'Frequency Response',
    specValue: '0 Hz – 0 Hz',
    material: 'Resin-stabilized braided textile + turned solid brass shells',
    dimensions: '115 mm × 95 mm × 55 mm knot sculpture',
    accentNote: 'Zero Bluetooth pairing required.',
    relatedSlugs: ['decorative-usb-cable', 'soundproof-megaphone', 'analog-cloud-storage']
  },
  {
    num: 26,
    slug: 'blank-compass',
    sku: 'USL-026-CMP',
    name: 'Blank Compass',
    subtitle: 'Heavy brushed brass bezel pointing toward wherever you already are.',
    price: 4799,
    category: 'Void Stationery',
    collectionId: 'void-stationery',
    isNewArrival: true,
    shortDescription: 'Precision sapphire-topped brass instrument featuring an empty matte dial and zero cardinal needles.',
    whyItExists: 'Because every direction feels equally unproductive today.',
    originStory: 'Demagnetized intentionally during a weekend retreat.',
    uselessScore: 94,
    specLabel: 'Magnetic Bearing',
    specValue: 'Anywhere & Nowhere',
    material: 'Turned solid brass + sapphire glass + Acid Lime center jewel',
    dimensions: '74 mm diameter × 20 mm',
    accentNote: 'Guaranteed never to misdirect you.',
    relatedSlugs: ['indoor-sundial', 'anti-magnifying-glass', 'pocket-sized-nothing']
  },
  {
    num: 27,
    slug: 'whispering-gong',
    sku: 'USL-027-GNG',
    name: 'Whispering Gong',
    subtitle: 'Suspended felt-wrapped bronze disc engineered for a polite soft thud.',
    price: 13499,
    category: 'Architectural Weight',
    collectionId: 'architectural-weight',
    badge: 'LIMITED EDITION',
    isLimitedEdition: true,
    limitedEditionCount: 'Edition of 50 Quiet Gongs',
    shortDescription: 'A museum-grade bronze disc completely damped in charcoal wool felt so ceremonial strikes whisper.',
    whyItExists: 'Announce important studio breakthroughs without startling anyone sleeping nearby.',
    originStory: 'Built for silent meditation studios with thin drywall.',
    uselessScore: 93,
    specLabel: 'Resonance Decay',
    specValue: '0.08 Seconds',
    material: 'Cast bronze core wrapped in merino acoustic felt + black steel stand',
    dimensions: '340 mm × 380 mm × 110 mm',
    accentNote: 'Includes felt-tipped mallet for ultra-quiet strikes.',
    relatedSlugs: ['soundproof-megaphone', 'the-silent-alarm', 'premium-brick']
  },
  {
    num: 28,
    slug: 'indoor-sundial',
    sku: 'USL-028-SUN',
    name: 'Indoor Sundial',
    subtitle: 'Carved travertine & brass gnomon strictly rated for windowless rooms.',
    price: 7499,
    category: 'Architectural Weight',
    collectionId: 'architectural-weight',
    shortDescription:
      'Unmarked travertine disc with a solid brushed brass gnomon that refuses to cast a shadow under diffuse LEDs.',
    whyItExists: 'Reminds basement offices that daylight is a social construct.',
    originStory: 'Commissioned for an underground creative studio in Berlin.',
    uselessScore: 95,
    specLabel: 'Optimal Lighting',
    specValue: 'Zero Direct Sunlight',
    material: 'Honed Roman travertine + solid brushed brass gnomon',
    dimensions: '210 mm diameter × 95 mm height',
    accentNote: 'Always reads "Maybe Later".',
    relatedSlugs: ['the-silent-alarm', 'solar-powered-nightlight', 'blank-compass']
  },
  {
    num: 29,
    slug: 'self-erasing-pen',
    sku: 'USL-029-PEN',
    name: 'Self-Erasing Fountain Pen',
    subtitle: 'Machined obsidian barrel with solid titanium nib and zero ink feed.',
    price: 4999,
    category: 'Void Stationery',
    collectionId: 'void-stationery',
    shortDescription: 'Glides effortlessly over Unfinished Notebooks leaving behind pure, invisible punctuation.',
    whyItExists: 'Everything you sign with it remains gracefully non-binding.',
    originStory: 'Perfected after three drafts of an NDA we chose never to print.',
    uselessScore: 97,
    specLabel: 'Ink Capacity',
    specValue: '0.00 ml Permanent Void',
    material: 'Matte anodized obsidian aluminum + brushed Grade-5 titanium nib',
    dimensions: '142 mm length × 13 mm diameter',
    accentNote: 'Zero cartridge leaks during air travel.',
    relatedSlugs: ['unfinished-notebook', 'non-stick-tape', 'solid-brass-sharpener']
  },
  {
    num: 30,
    slug: 'eternal-hourglass',
    sku: 'USL-030-HRG',
    name: 'Eternal Hourglass',
    subtitle: 'Twin-chamber borosilicate vessel sealed permanently empty of sand.',
    price: 10999,
    category: 'Atmospheric Goods',
    collectionId: 'atmospheric-goods',
    badge: 'LIMITED EDITION',
    isLimitedEdition: true,
    limitedEditionCount: 'Edition of 60 Timeless Bulbs',
    shortDescription: 'Flip it gracefully anytime; zero grains fall, measuring unlimited stretches of undisturbed time.',
    whyItExists: 'Deadlines lose their tyranny when the timer holds zero sand.',
    originStory: 'Sealed immediately before the silica shipment arrived.',
    uselessScore: 99,
    specLabel: 'Countdown Duration',
    specValue: '0 Seconds / Eternity',
    material: 'Hand-blown twin borosilicate bulbs + anodized obsidian pillars',
    dimensions: '230 mm height × 104 mm diameter',
    accentNote: 'Works identically upside down.',
    relatedSlugs: ['luxury-air-box', 'bottled-silence', 'the-silent-alarm']
  }
]

const EXTRA_PRODUCTS: Product[] = EXTRA_SEEDS.map((s) => {
  const img = `/images/products/${s.slug}.svg`
  return {
    id: `prod-${String(s.num).padStart(2, '0')}`,
    slug: s.slug,
    sku: s.sku,
    name: s.name,
    subtitle: s.subtitle,
    price: s.price,
    category: s.category,
    collectionId: s.collectionId,
    badge: s.badge,
    isNewArrival: s.isNewArrival,
    isBestSeller: s.isBestSeller,
    isLimitedEdition: s.isLimitedEdition,
    limitedEditionCount: s.limitedEditionCount,
    availabilityLabel: 'Fictional Demo Edition — Zero Purpose Certified',
    shortDescription: s.shortDescription,
    detailedDescription: `${s.shortDescription} Crafted under Shadow Company tolerances to provide unmistakable presence across editorial interiors while executing zero useful tasks.`,
    whyItExists: s.whyItExists,
    originStory: s.originStory,
    uselessScore: s.uselessScore,
    pointlessRating: `${(4.7 + (s.uselessScore - 89) * 0.026).toFixed(2)} / 5.00 Pointless Stars`,
    certificateSerial: `CERT-${s.sku}-${100 + s.num}`,
    image: img,
    angles: [
      { id: `${s.slug}-1`, label: 'Studio Elevation', src: img, caption: `${s.name} primary studio elevation.` },
      { id: `${s.slug}-2`, label: 'Detail Crop', src: img, caption: 'Close surface and material study.', filterClass: 'scale-125 contrast-110' },
      { id: `${s.slug}-3`, label: 'Archival Plate', src: img, caption: 'Monochrome archival inspection.', filterClass: 'grayscale contrast-125' }
    ],
    specifications: [
      { label: s.specLabel, value: s.specValue },
      { label: 'Practical Output', value: '0.00%' },
      { label: 'Firmware Version', value: 'None Required' }
    ],
    materialsAndDimensions: [
      `Material: ${s.material}`,
      `Dimensions: ${s.dimensions}`
    ],
    whatsIncluded: [
      `1 × USELESS™ ${s.name}`,
      '1 × Numbered Certificate of Certified Uselessness',
      '0 × Practical Instructions'
    ],
    careInstructions: [
      'Display prominently in uncluttered rooms.',
      'Avoid expecting functional results.'
    ],
    shippingSummary: 'Frontend demonstration only. Ships imaginarily in museum-grade void packaging.',
    relatedSlugs: s.relatedSlugs,
    accentNote: s.accentNote
  }
})

export const products: Product[] = [...CORE_TWELVE, ...EXTRA_PRODUCTS]

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function getRelatedProducts(product: Product): Product[] {
  return product.relatedSlugs
    .map((slug) => getProductBySlug(slug))
    .filter((p): p is Product => Boolean(p))
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount)
}
