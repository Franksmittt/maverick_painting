import { serviceLocations, type ServiceLocation } from "@/data/locations";

export type LocationRegionId = "central" | "east-rand" | "west-rand" | "south-rand";

export type LocationRegionHub = {
  slug: LocationRegionId;
  name: string;
  headline: string;
  metaTitle: string;
  metaDescription: string;
  narrative: string;
  focusAreas: string[];
  primaryLinks: { href: string; label: string }[];
};

export const locationRegionHubs: LocationRegionHub[] = [
  {
    slug: "east-rand",
    name: "East Rand",
    headline: "Industrial painting, warehouses and logistics coatings",
    metaTitle: "East Rand Painting Contractors | Industrial",
    metaDescription:
      "Painting contractors on the East Rand — Boksburg, Kempton Park, Germiston, Isando, and Benoni. Warehouse, plant, epoxy floors, and SANS line marking.",
    narrative:
      "The East Rand is Gauteng's manufacturing and distribution spine. Tilt-up warehouses, steel-frame plants, cold-chain facilities, and mixed-use logistics parks sit shoulder to shoulder from Boksburg through Germiston and Isando toward the O.R. Tambo freight corridor in Kempton Park. Facility managers and asset owners call us when paint programmes must respect production windows, live traffic aisles, and insurer expectations — not when they want a quick residential brush-over.\n\nMaverick Painting mobilises owner-supervised crews across Benoni, Boksburg, Germiston, Isando, Kempton Park, and lifestyle nodes such as Serengeti and Ebotse estates where HOA rules still apply. Industrial painting covers plant steel, pipe racks, bund walls, and roof sheets with corrosion-aware preparation and compliant film build. Warehouse painting uses HEA airless spray on large block and tilt-up elevations, with phased bay closures so pallets keep moving. Epoxy floor coatings address forklift traffic, chemical exposure, and reflectance targets in distribution centres. SANS-aligned yard and aisle line marking is scheduled with floor cures so demarcation lasts under real loads.\n\nQuotes start with a measured walk-through: substrate condition, access, shutdown tolerance, and safety induction requirements. We issue clear scopes with line items trustees and FMs can compare, photographic baselines, and manufacturer data sheet references on agreed systems. Where third-party QA is appointed, we work to the inspection hold points in the contract — we do not substitute paperwork for preparation.\n\nWhatsApp photos and a site address are enough to open a conversation. We respond with practical next steps — typically a condition assessment within a few business days, subject to site security and live-plant rules. If your East Rand asset needs painting that survives shift changes and audit questions, that is the work we are built for.",
    focusAreas: [
      "Factory and plant steel painting with corrosion-aware prep",
      "Warehouse interior and exterior HEA airless programmes",
      "Traffic-rated epoxy and polyurethane floor coatings",
      "SANS yard demarcation integrated with floor programmes",
    ],
    primaryLinks: [
      { href: "/painting/industrial", label: "Industrial painting" },
      { href: "/painting/epoxy-floors", label: "Epoxy flooring" },
      { href: "/painting/warehouse-painting", label: "Warehouse painting" },
      { href: "/painting/road-marking", label: "SANS line marking" },
    ],
  },
  {
    slug: "west-rand",
    name: "West Rand",
    headline: "Home, estate and commercial painting across the West Rand",
    metaTitle: "West Rand Painting Contractors | Homes & Roofs",
    metaDescription:
      "Roodepoort and Krugersdorp painting — exterior walls, interiors, roofs, and commercial coatings. Owner-supervised West Rand crews and clear fixed quotes.",
    narrative:
      "The West Rand stretches from Roodepoort's sectional-title and freehold suburbs through Krugersdorp's mix of residential, retail, and light industrial stock. Highveld sun, afternoon storms, and dust from ongoing development punish exterior coatings here faster than brochures suggest. Homeowners, body corporates, and small commercial landlords need painters who specify breathable or elastomeric wall systems, roof coatings compatible with existing finishes, and interior programmes that respect occupied rooms — not teams that thin paint and disappear after the first rainy season.\n\nMaverick serves Clearwater, Florida, Constantia Kloof, Krugersdorp North, Monument, Amberfield, and surrounding nodes with owner on site for critical hold points. Exterior wall painting follows proper preparation: crack routing where appropriate, fungicidal wash on algae-prone north faces, and primers matched to chalking acrylic or previously coated masonry. Interior painting defaults to low-VOC systems with furniture protection and daily clean-downs so families and staff can keep using the space. Roof painting is scoped after a walk on the tiles or sheeting — heat-reflective options are discussed where top-floor heat gain matters. Light commercial and small industrial envelopes in Krugersdorp get the same discipline: measured areas, access planned upfront, and phasing that does not treat a workshop like a bedroom repaint.\n\nTrustees and homeowners receive written scopes they can forward to insurers or HOAs. We document colours, systems, and expected maintenance cycles in plain language. Independent QA can be layered onto larger exterior programmes when the board appoints an inspector.\n\nSend a WhatsApp with the street address and a few elevation photos. We will confirm survey timing and what to expect on the quote — no bait pricing, no mystery surcharges after mobilisation. West Rand clients tend to book exterior and roof work in drier months; we help sequence interior phases when weather windows tighten.",
    focusAreas: [
      "Exterior wall renewals with Highveld-appropriate coating stacks",
      "Low-VOC interior painting for occupied homes and offices",
      "Roof coating surveys with heat-reflective options where suitable",
      "Commercial and light industrial façade and interior painting",
    ],
    primaryLinks: [
      { href: "/painting/external-walls", label: "Exterior painting" },
      { href: "/painting/interior-painting", label: "Interior painting" },
      { href: "/painting/roof-painting", label: "Roof painting" },
      { href: "/painting/commercial-painting", label: "Commercial painting" },
    ],
  },
  {
    slug: "south-rand",
    name: "South Rand",
    headline: "Body corporate, estates and residential painting",
    metaTitle: "South Rand Painting | Body Corporate & Estates",
    metaDescription:
      "Alberton, Glenvista, and Meyersdal painting for sectional-title schemes and estates — exteriors, stucco, roofs, rope access, and trustee-ready scopes.",
    narrative:
      "The South Rand is thick with sectional-title complexes, townhouse schemes, and gated estates where AGM calendars and STSMA reserve thinking drive maintenance decisions. Alberton, Glenvista, Meyersdal Eco Estate, Brackenhurst, and Randhart combine 1980s–2000s multi-storey stock with newer freehold homes that still fall under architectural or HOA control. Trustees and estate boards need painting contractors who deliver measured quotes, security inductions, mock-up panels, and handover packs — not ad hoc cash jobs that void warranties.\n\nMaverick programmes body corporate exterior painting in phases: scaffold or rope access where tower heights demand it, colour schedules trustees can circulate before work starts, and manufacturer-backed systems on agreed elevations. Stucco and textured wall coatings appear frequently on estate perimeter walls and cluster homes; we align texture, colour, and sealer stacks with estate-approved supplier lists where those rules exist. Roof painting on sectional-title blocks is scheduled with tenant communication and gutter protection so runoff does not stain fresh wall work. Interior common areas — lobbies, passages, parking signage touch-ups — can be bundled into the same maintenance year when budgets allow.\n\nHomeowners in Glenvista and surrounds book exterior, roof, and interior refreshes with the same crew standards: owner supervision, fixed scope after survey, and WhatsApp updates during the programme. Meyersdal Eco Estate clients often require low-VOC products and escorted access; we plan inductions and quiet hours before drums arrive on site.\n\nStart with address, scheme name or HOA contact, and recent photos of the elevations or roofs in question. We will propose survey dates and explain what documentation we can supply for the next trustee or board meeting — condition photographs, system sheets, and QA reports on scopes where inspection is contracted. Scopes stay painting-only so special levy discussions are not clouded by trades you did not tender.",
    focusAreas: [
      "Phased body corporate exterior programmes with trustee packs",
      "HOA-aligned stucco and textured façade coatings",
      "Roof painting coordinated with sectional-title access rules",
      "Rope access painting where scaffold is impractical on towers",
    ],
    primaryLinks: [
      { href: "/solutions/for-body-corporates", label: "Body corporate solutions" },
      { href: "/painting/body-corporate", label: "Body corporate painting" },
      { href: "/painting/stucco-wall-coatings", label: "Stucco coatings" },
      { href: "/access-solutions/rope-access-painting", label: "Rope access painting" },
    ],
  },
  {
    slug: "central",
    name: "Central Gauteng",
    headline: "Sandton, Midrand, Centurion and Pretoria painting programmes",
    metaTitle: "Central Gauteng Painting | JHB & Pretoria",
    metaDescription:
      "Painting in Sandton, Midrand, Centurion, Pretoria East, and Johannesburg North — high-rise access, commercial interiors, estates, and warehouse coatings.",
    narrative:
      "Central Gauteng joins Africa's financial core with N1 logistics growth, Centurion techno parks, and Pretoria East's estate corridors. Sandton's towers and sectional-title cliffs, Midrand's warehouses beside new sectional-title growth, Centurion's factories and golf estates, Pretoria East's HOA-controlled suburbs, and Johannesburg North's heritage homes each need different painting playbooks — but the same expectation: professional preparation, documented systems, and crews that do not treat every building like the last one.\n\nFacility managers in Sandton and Johannesburg North commission commercial interior and façade programmes with after-hours options and rope or mast access where street scaffold blocks traffic or tenant entrances. Body corporates appoint us for common-area and exterior renewals with photographic baselines for insurer files. Midrand and Centurion blend distribution centres, showrooms, and residential estates; we run warehouse and epoxy work alongside exterior painting for mixed portfolios under one contractor relationship where scopes allow. Pretoria East trustees and homeowners focus on UV-resistant exterior walls, roof coatings, and sectional-title phasing through Menlyn, Faerie Glen, Woodhill, and similar nodes.\n\nOwner supervision stays on the programmes that matter: access methods, wet-film checks on industrial work, and sign-off before final invoicing on large strata jobs. Quotes reference measurable areas and named products — not generic per-square-metre teasers.\n\nWhatsApp or call with the property address, building type, and who signs off (trustee, FM, homeowner). We map you to the right city page in our locations hub and book a survey that respects your site's induction and occupancy rules. Central Gauteng moves fast; we aim to return a clear written scope you can action without chasing follow-ups. Our city location pages spell out Sandton rope access, Centurion epoxy, and Pretoria East roof surveys in detail — start there if you already know the suburb.",
    focusAreas: [
      "High-rise rope access and mast painting for towers and façades",
      "Midrand and Centurion warehouse and commercial coatings",
      "Sandton body corporate and commercial interior programmes",
      "Pretoria East and Johannesburg North estate exterior renewals",
    ],
    primaryLinks: [
      { href: "/locations/sandton", label: "Sandton" },
      { href: "/locations/midrand", label: "Midrand" },
      { href: "/locations/centurion", label: "Centurion" },
      { href: "/locations/pretoria-east", label: "Pretoria East" },
    ],
  },
];

export function getLocationRegion(slug: string) {
  return locationRegionHubs.find((region) => region.slug === slug);
}

export function getLocationsByRegion(region: LocationRegionId): ServiceLocation[] {
  return serviceLocations.filter((loc) => loc.region === region);
}