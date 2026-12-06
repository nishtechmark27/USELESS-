import type { Product, ProductCategory } from '../types'
import { newProducts } from './newProducts'

export const ALL_PRODUCT_CATEGORIES: ProductCategory[] = [
  'Motorsport Absurdia',
  'Surreal Couture',
  'Architectural Weight',
  'Atmospheric Goods',
  'Silent Tech',
  'Void Stationery'
]

const legacyProducts: Product[] = [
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
      'Meticulously quarried from non-strategic alluvial clay and fired for 72 hours until it achieves complete moral neutrality. The USELESS™ Premium Brick performs zero computational tasks, sends zero notifications, and refuses to pair with Bluetooth. Place it on a travertine credenza, a mahogany desk, or the floor of a minimalist loft to instantly signal that you understand form without function.',
    whyItExists:
      'Modern objects demand your attention. A brick asks nothing of you except structural respect and occasional dusting.',
    originStory:
      'Discovered behind a brutalist architectural archive in Chandigarh during an afternoon when our lead curator refused to open his laptop. After staring at a solitary clay block for four hours, he declared it finished.',
    uselessScore: 98,
    pointlessRating: '4.98 / 5.00 Pointless Stars',
    certificateSerial: 'CERT-USL-BRK-0991',
    image: '/images/products/premium-brick.jpg',
    angles: [
      {
        id: 'brick-front',
        label: 'Monolith Elevation',
        src: '/images/products/premium-brick.jpg',
        caption: 'Front studio elevation on warm travertine plinth.'
      },
      {
        id: 'brick-detail',
        label: 'Porous Micro-Texture',
        src: '/images/products/premium-brick.jpg',
        caption: 'Close inspection of kiln-baked clay grain (zoomed crop).',
        filterClass: 'scale-125 contrast-110'
      },
      {
        id: 'brick-nocturne',
        label: 'Chiaroscuro Study',
        src: '/images/products/premium-brick.jpg',
        caption: 'Low-key gallery lighting study at 22:00.',
        filterClass: 'brightness-75 contrast-125 saturate-50'
      },
      {
        id: 'brick-blueprint',
        label: 'Archival Negative',
        src: '/images/products/premium-brick.jpg',
        caption: 'Archival contact sheet inspection.',
        filterClass: 'grayscale contrast-125'
      }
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
      'Finish: Raw matte terracotta-charcoal mineral slip'
    ],
    whatsIncluded: [
      '1 × USELESS™ Premium Brick',
      '1 × Numbered Certificate of Certified Uselessness',
      '1 × Velvet resting cloth (purely theatrical)',
      '0 × Charging cables or instructions'
    ],
    careInstructions: [
      'Do not water; it will not sprout.',
      'Wipe lightly with a dry museum microfiber cloth.',
      'Avoid dropping on toes or high-ego glass coffee tables.'
    ],
    shippingSummary:
      'Frontend demonstration only. In our fictional universe, it ships in an unnecessarily large museum crate.',
    relatedSlugs: ['premium-paperweight', 'luxury-air-box', 'luxury-empty-frame'],
    accentNote: 'Will outlast every device you currently own.'
  },
  {
    id: 'prod-02',
    slug: 'invisible-water',
    sku: 'USL-002-H20',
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
      'Harvested conceptually from clouds that changed their mind before raining, USELESS™ Invisible Water is sealed inside an architectural laboratory-grade borosilicate carafe. It solves the greatest tragedy of hydration: wetness. Enjoy the aesthetic ritual of pouring nothing into your finest glassware while guests nod politely in quiet confusion.',
    whyItExists:
      'Water spills on keyboards. Invisible Water never betrays your electronics or your linen tablecloth.',
    originStory:
      'Born after a studio intern forgot to refill the carafe before a luxury tableware shoot. The lighting was so extraordinary that the art director forbade anyone from adding liquid.',
    uselessScore: 99,
    pointlessRating: '4.99 / 5.00 Pointless Stars',
    certificateSerial: 'CERT-USL-H2O-0412',
    image: '/images/products/invisible-water.svg',
    angles: [
      {
        id: 'water-main',
        label: 'Refractive Study',
        src: '/images/products/invisible-water.svg',
        caption: 'Borosilicate carafe refracting studio light.'
      },
      {
        id: 'water-neck',
        label: 'Optical Rim',
        src: '/images/products/invisible-water.svg',
        caption: 'Precision-cut pouring lip holding back nothing.',
        filterClass: 'scale-125 brightness-105'
      },
      {
        id: 'water-caustic',
        label: 'Evening Caustics',
        src: '/images/products/invisible-water.svg',
        caption: 'Warm amber gallery illumination.',
        filterClass: 'sepia-[.22] contrast-115'
      }
    ],
    specifications: [
      { label: 'Moisture Content', value: '0.00% RH' },
      { label: 'pH Level', value: 'Philosophically Neutral' },
      { label: 'Volume', value: '750 ml of Unbothered Air' },
      { label: 'Boiling Point', value: 'Not Applicable' },
      { label: 'Spill Risk', value: 'Mathematically Zero' }
    ],
    materialsAndDimensions: [
      'Vessel: 3.3 Lab-grade hand-blown borosilicate glass',
      'Dimensions: 260 mm height × 92 mm diameter',
      'Stopper: Ground glass seal (optional air retention)'
    ],
    whatsIncluded: [
      '1 × Architectural Borosilicate Carafe',
      '750 ml (approx.) of certified Invisible Water',
      '1 × Embossed Certificate of Non-Hydration'
    ],
    careInstructions: [
      'Do not fill with ordinary tap water; it ruins the illusion.',
      'Never refrigerate—cold nothing tastes identical to warm nothing.',
      'Polish exterior glass with lint-free cotton.'
    ],
    shippingSummary:
      'Frontend demo item. Weighs noticeably less than expected, even conceptually.',
    relatedSlugs: ['premium-nothing-jar', 'luxury-air-box', 'invisible-umbrella'],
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
      'Why collect cluttered artifacts when the most precious luxury in modern life is unobstructed emptiness? The Luxury Air Box is CNC-machined from aerospace-grade aluminum, finished in deep satin obsidian, and fitted with low-iron museum glass panes. Inside sits carefully undisturbed room-temperature air—untouched by ambition, productivity, or calendar invites.',
    whyItExists:
      'To remind you that even an empty cube becomes priceless when chamfered to 0.05 mm tolerances.',
    originStory:
      'Originally engineered as a protective housing for a prototype we later canceled. We realized the housing was far superior to the missing product.',
    uselessScore: 100,
    pointlessRating: '5.00 / 5.00 Pointless Stars',
    certificateSerial: 'CERT-USL-AIR-0001',
    image: '/images/products/luxury-air-box.jpg',
    angles: [
      {
        id: 'air-hero',
        label: 'Dark Gallery Pedestal',
        src: '/images/products/luxury-air-box.jpg',
        caption: 'Flagship perspective under surgical rim lighting.'
      },
      {
        id: 'air-corner',
        label: 'Chamfer Joinery',
        src: '/images/products/luxury-air-box.jpg',
        caption: 'Precision anodized aluminum corner tolerances.',
        filterClass: 'scale-125 contrast-115'
      },
      {
        id: 'air-archive',
        label: 'Monochrome Study',
        src: '/images/products/luxury-air-box.jpg',
        caption: 'High-contrast archival plate.',
        filterClass: 'grayscale contrast-125'
      }
    ],
    specifications: [
      { label: 'Internal Contents', value: '1,000 cm³ Ambient Nothing' },
      { label: 'Tolerance', value: '±0.05 mm CNC Milled' },
      { label: 'Glass Clarity', value: '99.2% Anti-Reflective Optical' },
      { label: 'Purpose Index', value: '0.00%' },
      { label: 'Presence Index', value: '100.00%' }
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
      'Do not open; replacement studio air cannot be downloaded.',
      'Display away from practical kitchen appliances.'
    ],
    shippingSummary:
      'Demo checkout only. Packaged inside an equally serene black display sleeve.',
    relatedSlugs: ['premium-nothing-jar', 'pocket-sized-nothing', 'premium-brick'],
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
      'Bound in raw Belgian linen with an intentionally missing spine finish so your procrastination looks architectural.',
    detailedDescription:
      'Most notebooks pressure you to change your life on page one. The Unfinished Notebook relieves you of that burden immediately. Features exposed Smyth-sewn binding that trails slightly off the spine, 120gsm archival cream cotton paper, and a subtle blind-debossed cover mark that promises greatness later—never today.',
    whyItExists:
      'Because 87% of luxury notebooks remain blank after the first three hopeful pages anyway.',
    originStory:
      'A master bookbinder stopped work halfway through a Friday afternoon and never returned. Our creative director framed the prototype.',
    uselessScore: 89,
    pointlessRating: '4.74 / 5.00 Pointless Stars',
    certificateSerial: 'CERT-USL-NTB-0192',
    image: '/images/products/unfinished-notebook.jpg',
    angles: [
      {
        id: 'nb-open',
        label: 'Flatlay Spread',
        src: '/images/products/unfinished-notebook.jpg',
        caption: 'Raw Belgian linen and untouched cotton leaves.'
      },
      {
        id: 'nb-paper',
        label: '120gsm Grain',
        src: '/images/products/unfinished-notebook.jpg',
        caption: 'Macro grain of unruled cream paper.',
        filterClass: 'scale-125 brightness-105'
      },
      {
        id: 'nb-shadow',
        label: 'Afternoon Light',
        src: '/images/products/unfinished-notebook.jpg',
        caption: 'Raking studio shadow across open spread.',
        filterClass: 'contrast-120 brightness-90'
      }
    ],
    specifications: [
      { label: 'Page Count', value: '192 Unfinished Pages' },
      { label: 'Ruling', value: 'Pure Void (Unruled)' },
      { label: 'Completion Rate', value: 'Recommended 0–2%' },
      { label: 'Paper Weight', value: '120 gsm Acid-Free Cotton' },
      { label: 'Binding', value: 'Intentionally Unsealed Thread' }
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
      'Write at most three profound words on page 1, then leave closed for six months.',
      'Keep dry and away from productive people.'
    ],
    shippingSummary:
      'Frontend demonstration item. Arrives ready to inspire guilt-free inaction.',
    relatedSlugs: ['luxury-empty-frame', 'premium-paperweight', 'the-silent-alarm'],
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
      'Sculptural walnut handle and delicate transparent wireframe ribs engineered to let every single raindrop pass freely.',
    detailedDescription:
      'Rain is nature’s cinema; blocking it with opaque nylon is an act of cowardice. The USELESS™ Invisible Umbrella preserves the noble ritual of carrying an umbrella without interfering with precipitation. Featuring a turned matte walnut handle, brushed brass collar, and delicate translucent ribs with zero canopy.',
    whyItExists:
      'So you can look exquisitely prepared in drizzle while remaining philosophically wet.',
    originStory:
      'Inspired by an architectural sketch where the draftsman forgot to draw the fabric layer and everyone praised the transparency.',
    uselessScore: 97,
    pointlessRating: '4.95 / 5.00 Pointless Stars',
    certificateSerial: 'CERT-USL-UMB-0308',
    image: '/images/products/invisible-umbrella.jpg',
    angles: [
      {
        id: 'umb-main',
        label: 'Canopy Absence',
        src: '/images/products/invisible-umbrella.jpg',
        caption: 'Suspended wireframe ribs with walnut handle.'
      },
      {
        id: 'umb-rib',
        label: 'Joint Mechanics',
        src: '/images/products/invisible-umbrella.jpg',
        caption: 'Detail of transparent glass-polymer ribs.',
        filterClass: 'scale-125 contrast-110'
      },
      {
        id: 'umb-mono',
        label: 'Monochrome Silhouette',
        src: '/images/products/invisible-umbrella.jpg',
        caption: 'Architectural study in shadow.',
        filterClass: 'grayscale contrast-125'
      }
    ],
    specifications: [
      { label: 'Rain Protection', value: '0.00% (100% Breathable)' },
      { label: 'Wind Resistance', value: 'Passes Straight Through' },
      { label: 'UV Blocking', value: 'None Whatsoever' },
      { label: 'Rib Count', value: '8 Sculptural Glass Ribs' },
      { label: 'Drying Time', value: 'Instantaneous' }
    ],
    materialsAndDimensions: [
      'Handle: Hand-turned American Black Walnut + Brushed Brass',
      'Ribs: Optical polycarbonate filaments',
      'Open Span: 980 mm of pure air'
    ],
    whatsIncluded: [
      '1 × Invisible Umbrella',
      '1 × Canvas slip sleeve (ironically waterproof)',
      '1 × Fictional Warranty Against Dryness'
    ],
    careInstructions: [
      'Open indoors without fear of superstition.',
      'Wipe walnut handle after dramatic monsoon walks.'
    ],
    shippingSummary: 'Frontend demo only. Ships folded in sleek matte tube.',
    relatedSlugs: ['invisible-water', 'luxury-air-box', 'decorative-usb-cable'],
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
      'Every jar is blown from thick lead-free optical crystal, rinsed three times with purified imagination, dried in silence, and sealed beneath a matte obsidian beeswax cap. Place it beside Himalayan bath salts or artisanal matcha tins to demonstrate effortless superiority over people who own things.',
    whyItExists:
      'Minimalism reaches its logical summit when even the jar contains nothing.',
    originStory:
      'Created for clients who loved our packaging far more than any physical object we proposed putting inside.',
    uselessScore: 96,
    pointlessRating: '4.92 / 5.00 Pointless Stars',
    certificateSerial: 'CERT-USL-JAR-0774',
    image: '/images/products/premium-nothing-jar.svg',
    angles: [
      {
        id: 'jar-main',
        label: 'Apothecary Profile',
        src: '/images/products/premium-nothing-jar.svg',
        caption: 'Hand-blown optical crystal with obsidian wax seal.'
      },
      {
        id: 'jar-seal',
        label: 'Wax Seal Macro',
        src: '/images/products/premium-nothing-jar.svg',
        caption: 'Matte black cap detail.',
        filterClass: 'scale-125 contrast-115'
      },
      {
        id: 'jar-warm',
        label: 'Travertine Light',
        src: '/images/products/premium-nothing-jar.svg',
        caption: 'Warm gallery angle.',
        filterClass: 'sepia-[.15] contrast-110'
      }
    ],
    specifications: [
      { label: 'Net Weight', value: '0 g (Contents) / 620 g (Jar)' },
      { label: 'Seal Type', value: 'Obsidian Beeswax Stopper' },
      { label: 'Shelf Life', value: 'Eternity' },
      { label: 'Refillable', value: 'Already Full' }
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
    careInstructions: [
      'Do not break seal unless experiencing an existential emergency.',
      'Keep upright—though upside down looks identical.'
    ],
    shippingSummary: 'Frontend demo only. Packed in shock-absorbent foam to protect the void.',
    relatedSlugs: ['pocket-sized-nothing', 'luxury-air-box', 'invisible-water'],
    accentNote: 'Gluten-free, vegan, zero-calorie void.'
  },
  {
    id: 'prod-07',
    slug: 'decorative-usb-cable',
    sku: 'USL-007-USB',
    name: 'Decorative USB Cable',
    subtitle: 'Braided obsidian textile ending in two solid, pinless brass caps.',
    price: 2499,
    category: 'Silent Tech',
    collectionId: 'silent-tech',
    badge: 'NEW ARRIVAL',
    isNewArrival: true,
    availabilityLabel: 'Fictional Demo Edition — Incompatible With Everything',
    shortDescription:
      'Zero data transfer. Zero power delivery. Designed strictly to drape poetically across a studio desk.',
    detailedDescription:
      'Tech minimalism taught us to hide cables; USELESS™ invites you to celebrate a cable liberated from electricity. Woven in heavyweight matte obsidian textile and terminated with solid CNC-turned brass plugs containing zero pins, zero circuitry, and zero anxiety.',
    whyItExists:
      'For clean desk setups that crave the sculptural rhythm of a coiled cable without the burden of charging anything.',
    originStory:
      'Forged after our designer spent ₹4,000 on a custom mechanical keyboard cable only to realize he preferred looking at the coil unplugged.',
    uselessScore: 94,
    pointlessRating: '4.88 / 5.00 Pointless Stars',
    certificateSerial: 'CERT-USL-USB-0519',
    image: '/images/products/decorative-usb-cable.jpg',
    angles: [
      {
        id: 'usb-coil',
        label: 'Sculptural Coil',
        src: '/images/products/decorative-usb-cable.jpg',
        caption: 'Coiled braided textile with solid brass terminators.'
      },
      {
        id: 'usb-plug',
        label: 'Pinless Brass End',
        src: '/images/products/decorative-usb-cable.jpg',
        caption: 'Solid machined brass block—fits zero ports.',
        filterClass: 'scale-125 contrast-115'
      },
      {
        id: 'usb-dark',
        label: 'Editorial Shadow',
        src: '/images/products/decorative-usb-cable.jpg',
        caption: 'Deep contrast desk lighting.',
        filterClass: 'brightness-75 contrast-125'
      }
    ],
    specifications: [
      { label: 'Transfer Speed', value: '0 Gbps (Pure Peace)' },
      { label: 'Wattage', value: '0W Non-Delivery' },
      { label: 'Port Standard', value: 'USB-None' },
      { label: 'Length', value: '1.5 m of Aesthetic Drape' }
    ],
    materialsAndDimensions: [
      'Jacket: Double-braided matte black nylon-cotton sheath',
      'Connectors: Solid C36000 architectural brass',
      'Length: 1,500 mm'
    ],
    whatsIncluded: [
      '1 × Decorative USB Cable',
      '1 × Leather cable strap (for fastening nothing to nothing)',
      '1 × Certificate of Zero Bandwidth'
    ],
    careInstructions: [
      'Do not force into laptop ports; it is solid brass and deeply stubborn.',
      'Coil artistically near a ceramic espresso cup.'
    ],
    shippingSummary: 'Frontend demo only. Ships neatly coiled in archival tissue.',
    relatedSlugs: ['unnecessary-button', 'the-silent-alarm', 'unfinished-notebook'],
    accentNote: 'Backward incompatible with all past and future devices.'
  },
  {
    id: 'prod-08',
    slug: 'unnecessary-button',
    sku: 'USL-008-BTN',
    name: 'Unnecessary Button',
    subtitle: 'Surgical Acid Lime mechanical click mounted to solid black basalt.',
    price: 5999,
    category: 'Silent Tech',
    collectionId: 'silent-tech',
    badge: 'BEST SELLER',
    isBestSeller: true,
    availabilityLabel: 'Fictional Demo Edition — Clicks Into Oblivion',
    shortDescription:
      'Engineered with a bespoke high-tactile German switch that triggers absolutely nothing upon actuation.',
    detailedDescription:
      'Human beings were born to press satisfying buttons, yet every modern click triggers an invoice, a meeting, or a push notification. The USELESS™ Unnecessary Button restores pure mechanical joy: a precision anodized Acid Lime dome mounted in a heavy matte basalt cube. Press it once. Hear a crisp, velvet click. Watch nothing happen.',
    whyItExists:
      'Pure dopamine of actuation, completely detached from consequence.',
    originStory:
      'Built by an industrial switch engineer suffering from burnout who wired a €400 studio switch to a blank wall.',
    uselessScore: 95,
    pointlessRating: '4.94 / 5.00 Pointless Stars',
    certificateSerial: 'CERT-USL-BTN-0880',
    image: '/images/products/unnecessary-button.jpg',
    angles: [
      {
        id: 'btn-main',
        label: 'Hero Actuation',
        src: '/images/products/unnecessary-button.jpg',
        caption: 'Anodized #B6F33A dome set in matte basalt.'
      },
      {
        id: 'btn-macro',
        label: 'Bezel Precision',
        src: '/images/products/unnecessary-button.jpg',
        caption: 'Zero-gap machined tolerance around travel ring.',
        filterClass: 'scale-125 contrast-110'
      },
      {
        id: 'btn-gallery',
        label: 'Nocturne Studio',
        src: '/images/products/unnecessary-button.jpg',
        caption: 'Low-light desk placement.',
        filterClass: 'brightness-90 contrast-120'
      }
    ],
    specifications: [
      { label: 'Actuation Force', value: '68g Tactile Crisp' },
      { label: 'Rated Lifespan', value: '50,000,000 Meaningless Clicks' },
      { label: 'Output Signal', value: 'Pure Silence' },
      { label: 'Base Material', value: 'Honed Black Basalt (1.1 kg)' }
    ],
    materialsAndDimensions: [
      'Cap: CNC-machined 6061 aluminum anodized in USELESS™ Acid Lime',
      'Chassis: Hand-honed volcanic basalt block',
      'Dimensions: 90 mm × 90 mm × 62 mm'
    ],
    whatsIncluded: [
      '1 × Unnecessary Button',
      '1 × Interactive Test Click (pre-installed)',
      '1 × Certificate of Non-Triggering'
    ],
    careInstructions: [
      'Press freely during stressful video calls.',
      'Do not attempt to wire to smart home lighting; let it remain pure.'
    ],
    shippingSummary: 'Frontend demo only. Try clicking our interactive button on the product page.',
    relatedSlugs: ['the-silent-alarm', 'decorative-usb-cable', 'premium-brick'],
    accentNote: 'Try clicking the live simulator below.'
  },
  {
    id: 'prod-09',
    slug: 'luxury-empty-frame',
    sku: 'USL-009-FRM',
    name: 'Luxury Empty Frame',
    subtitle: 'Museum-grade walnut and brass framing pure plastered wall.',
    price: 11999,
    category: 'Architectural Weight',
    collectionId: 'architectural-weight',
    badge: 'LIMITED EDITION',
    isLimitedEdition: true,
    limitedEditionCount: 'Edition of 75 Gallery Frames',
    availabilityLabel: 'Fictional Demo Edition — Art Excluded Intentionally',
    shortDescription:
      'Hand-mitered walnut and brushed brass gallery frame with zero backing board, celebrating your own wall.',
    detailedDescription:
      'Every photograph or oil painting eventually feels dated. A blank wall, however, changes subtly with every passing hour of daylight. The USELESS™ Luxury Empty Frame omits glass, matboard, and artwork so you can curate shadows, plaster texture, and silence directly on your interior wall.',
    whyItExists:
      'Your drywall deserves museum-grade framing without the distraction of a painting.',
    originStory:
      'After an auction house lost a minimalist monochrome canvas in transit, the remaining empty frame drew longer contemplation from critics.',
    uselessScore: 93,
    pointlessRating: '4.86 / 5.00 Pointless Stars',
    certificateSerial: 'CERT-USL-FRM-0044',
    image: '/images/products/luxury-empty-frame.jpg',
    angles: [
      {
        id: 'frm-wall',
        label: 'Wall Installation',
        src: '/images/products/luxury-empty-frame.jpg',
        caption: 'Mitered walnut framing warm limewash plaster.'
      },
      {
        id: 'frm-corner',
        label: 'Brass Spline Corner',
        src: '/images/products/luxury-empty-frame.jpg',
        caption: 'Hand-joined corner spline in brushed brass.',
        filterClass: 'scale-125 contrast-110'
      },
      {
        id: 'frm-mono',
        label: 'Shadow Cast',
        src: '/images/products/luxury-empty-frame.jpg',
        caption: 'Raking afternoon shadow across enclosed plaster.',
        filterClass: 'grayscale contrast-120'
      }
    ],
    specifications: [
      { label: 'Artwork Included', value: 'None (Your Wall)' },
      { label: 'Glazing', value: 'Open-Air Museum Format' },
      { label: 'Joinery', value: 'Spline-Reinforced 45° Miter' },
      { label: 'Curatorial Depth', value: '42 mm Gallery Box Profile' }
    ],
    materialsAndDimensions: [
      'Moulding: Kiln-dried oiled walnut with brushed brass inlay',
      'Dimensions: 600 mm × 750 mm × 42 mm',
      'Hardware: Concealed gallery French cleat included'
    ],
    whatsIncluded: [
      '1 × Luxury Empty Frame',
      '1 × Brass gallery title plaque reading "Untitled Wall"',
      '1 × French cleat mounting bar'
    ],
    careInstructions: [
      'Dust top edge monthly; avoid hanging actual prints inside.',
      'Re-hang slightly off-center for elevated gallery tension.'
    ],
    shippingSummary: 'Frontend demo only. Arrives with corner protectors around empty air.',
    relatedSlugs: ['premium-brick', 'unfinished-notebook', 'luxury-air-box'],
    accentNote: 'Turns any landlord-beige wall into a Biennale piece.'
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
      'A matte obsidian desk clock stripped of hands, numerals, and chimes—leaving one calm Acid Lime LED dot.',
    detailedDescription:
      'Inspired by the purity of classic industrial design—and the radical belief that mornings should never be interrupted—The Silent Alarm refuses to measure seconds or emit sound. Set it for 07:00 AM, 09:00 AM, or eternity; it silently respects your sleep without judging your schedule.',
    whyItExists:
      'Because the finest alarm clock is one that lets you wake up when your soul finishes buffering.',
    originStory:
      'Designed in 2025 after our studio founder threw three smart speakers into a linen closet.',
    uselessScore: 96,
    pointlessRating: '4.91 / 5.00 Pointless Stars',
    certificateSerial: 'CERT-USL-ALM-0700',
    image: '/images/products/the-silent-alarm.jpg',
    angles: [
      {
        id: 'alm-main',
        label: 'Blank Faceplate',
        src: '/images/products/the-silent-alarm.jpg',
        caption: 'Handless obsidian dial with subtle Acid Lime dot.'
      },
      {
        id: 'alm-side',
        label: 'Dial Detail',
        src: '/images/products/the-silent-alarm.jpg',
        caption: 'Single unblinking lime indicator.',
        filterClass: 'scale-125 contrast-115'
      },
      {
        id: 'alm-dark',
        label: 'Bedside 03:00 AM',
        src: '/images/products/the-silent-alarm.jpg',
        caption: 'Zero-glare nocturnal profile.',
        filterClass: 'brightness-75 contrast-130'
      }
    ],
    specifications: [
      { label: 'Decibel Output', value: '0 dB (Absolute Whisper)' },
      { label: 'Time Accuracy', value: 'Completely Subjective' },
      { label: 'Snooze Function', value: 'Permanent' },
      { label: 'Display', value: '1 × Calm Acid Lime Dot' }
    ],
    materialsAndDimensions: [
      'Housing: Bead-blasted anodized black aluminum',
      'Lens: Matte anti-glare sapphire-coated glass',
      'Dimensions: 112 mm diameter × 46 mm depth'
    ],
    whatsIncluded: [
      '1 × The Silent Alarm',
      '1 × Non-functioning snooze dial (turns smoothly)',
      '1 × Certificate of Unhurried Living'
    ],
    careInstructions: [
      'Place beside your bed and sleep until noon.',
      'Guaranteed never to emit a harsh beep.'
    ],
    shippingSummary: 'Frontend demo only. Dispatches whenever it feels ready.',
    relatedSlugs: ['unnecessary-button', 'decorative-usb-cable', 'unfinished-notebook'],
    accentNote: '100% snooze success rate.'
  },
  {
    id: 'prod-11',
    slug: 'pocket-sized-nothing',
    sku: 'USL-011-PKT',
    name: 'Pocket-Sized Nothing',
    subtitle: 'Machined titanium EDC capsule housing portable emptiness.',
    price: 1999,
    category: 'Void Stationery',
    collectionId: 'void-stationery',
    availabilityLabel: 'Fictional Demo Edition — Pocket Ready',
    shortDescription:
      'Grade-5 brushed titanium hinged capsule lined in matte obsidian velvet so you can carry nothing everywhere.',
    detailedDescription:
      'Everyday Carry enthusiasts obsess over titanium flashlights, pry bars, and brass pens. Pocket-Sized Nothing completes the kit with the one item nobody knew was missing: a precision-machined Grade-5 titanium vault engineered to safely transport a small portion of pure, uninterrupted void in your trouser pocket.',
    whyItExists:
      'So when someone asks "What’s in your pocket?", you can dramatically click open a titanium case and show them nothing.',
    originStory:
      'Machined during leftover CNC spindle hours originally booked for luxury watch clasps.',
    uselessScore: 95,
    pointlessRating: '4.89 / 5.00 Pointless Stars',
    certificateSerial: 'CERT-USL-PKT-0111',
    image: '/images/products/pocket-sized-nothing.jpg',
    angles: [
      {
        id: 'pkt-open',
        label: 'Open Vault',
        src: '/images/products/pocket-sized-nothing.jpg',
        caption: 'Hinged titanium shell exposing obsidian velvet void.'
      },
      {
        id: 'pkt-hinge',
        label: 'Machined Hinge',
        src: '/images/products/pocket-sized-nothing.jpg',
        caption: 'Precision micro-detent hinge closure.',
        filterClass: 'scale-125 contrast-110'
      }
    ],
    specifications: [
      { label: 'Storage Capacity', value: '12 cm³ Portable Nothing' },
      { label: 'Alloy', value: 'Grade-5 Ti-6Al-4V Titanium' },
      { label: 'Magnetic Clasp', value: 'Satisfying Snap' },
      { label: 'Pocket Bulge', value: 'Minimal & Distinguished' }
    ],
    materialsAndDimensions: [
      'Shell: Brushed Grade-5 Titanium',
      'Lining: Japanese matte black flocked velvet',
      'Dimensions: 58 mm × 38 mm × 16 mm'
    ],
    whatsIncluded: [
      '1 × Pocket-Sized Nothing Titanium Case',
      '1 × Travel-sized sample of Nothing (pre-loaded)',
      '1 × Mini Certificate of Portable Emptiness'
    ],
    careInstructions: [
      'Keep closed in high winds to retain original factory nothing.',
      'May be opened dramatically at dinner parties.'
    ],
    shippingSummary: 'Frontend demo only. Fits comfortably in coin pockets and existential crises.',
    relatedSlugs: ['premium-nothing-jar', 'luxury-air-box', 'unnecessary-button'],
    accentNote: 'TSA-approved in all dimensions of reality.'
  },
  {
    id: 'prod-12',
    slug: 'premium-paperweight',
    sku: 'USL-012-PWT',
    name: 'Premium Paperweight',
    subtitle: 'Hand-turned mirror basalt sphere for an entirely paperless era.',
    price: 4499,
    category: 'Architectural Weight',
    collectionId: 'architectural-weight',
    availabilityLabel: 'Fictional Demo Edition — Zero Paper Required',
    shortDescription:
      'A dense mirror-polished volcanic basalt orb and brushed brass halo engineered to anchor documents you no longer print.',
    detailedDescription:
      'In a world of cloud drives and digital PDFs, the physical paperweight has achieved glorious obsolescence. Ours is turned from dark volcanic basalt to a mirror-black sheen and paired with a separate brushed brass resting ring. Place it near your trackpad to remind your digital files of gravity.',
    whyItExists:
      'Nothing makes a cloud-based workflow feel more grounded than 1.4 kilograms of polished stone.',
    originStory:
      'Conceived when our accountant switched fully to paperless billing and missed the dramatic thud of heavy desk objects.',
    uselessScore: 91,
    pointlessRating: '4.82 / 5.00 Pointless Stars',
    certificateSerial: 'CERT-USL-PWT-0612',
    image: '/images/products/premium-paperweight.jpg',
    angles: [
      {
        id: 'pwt-main',
        label: 'Orb & Brass Ring',
        src: '/images/products/premium-paperweight.jpg',
        caption: 'Polished volcanic basalt sphere with brass resting halo.'
      },
      {
        id: 'pwt-ref',
        label: 'Mirror Polish',
        src: '/images/products/premium-paperweight.jpg',
        caption: 'Deep mineral sheen under soft museum spot.',
        filterClass: 'scale-125 contrast-115'
      }
    ],
    specifications: [
      { label: 'Paper Held', value: '0 Sheets (Paperless Ready)' },
      { label: 'Density', value: '2.9 g/cm³ Volcanic Basalt' },
      { label: 'Rolling Tendency', value: 'Mitigated by Brass Ring' },
      { label: 'Digital Sync', value: 'Unsupported' }
    ],
    materialsAndDimensions: [
      'Sphere: Mirror-polished natural volcanic basalt (82 mm dia.)',
      'Ring: Brushed solid brass pedestal ring',
      'Total Mass: 1.42 kg'
    ],
    whatsIncluded: [
      '1 × Basalt Sphere',
      '1 × Brushed Brass Halo Ring',
      '1 × Certificate of Gravitational Commitment'
    ],
    careInstructions: [
      'Do not place on glass desks without the brass ring.',
      'Polishes naturally with thoughtful contemplation.'
    ],
    shippingSummary: 'Frontend demo only. Heavily cushioned for zero purpose.',
    relatedSlugs: ['premium-brick', 'luxury-empty-frame', 'unnecessary-button'],
    accentNote: 'Will firmly hold down invisible invoices.'
  }
]

export const products: Product[] = [...legacyProducts, ...newProducts]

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
