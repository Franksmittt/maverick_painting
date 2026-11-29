import type { ServiceDeepPageContent, ServiceSpokeId } from "@/lib/service-deep-types";

export const serviceDeepRegistryB: Pick<
  Record<ServiceSpokeId, ServiceDeepPageContent>,
  | "industrial-epoxy-flooring"
  | "cemcrete-floors"
  | "wall-cladding"
  | "cemcrete-external-walls"
  | "hygienic-food-grade"
  | "marmoran-wall-systems"
  | "industrial-corrosion-control"
  | "body-corporate"
  | "industrial-painting"
  | "roof-painting"
  | "stucco-wall-coatings"
  | "rope-access-painting"
  | "commercial-painting"
  | "high-volume-commercial-painting"
  | "interior-painting"
  | "internal-walls"
  | "external-walls"
  | "warehouse-painting"
  | "parking-garage-painting"
  | "road-marking"
> = {
  "industrial-epoxy-flooring": {
    meta: {
      title: "Epoxy Flooring Gauteng | Industrial & Warehouse Floors",
      description:
        "Epoxy and polyurethane floors for Gauteng warehouses and factories — CSP prep, chemical resistance, slip ratings, and documented film build.",
      path: "/painting/epoxy-floors",
    },
    h1: "Industrial epoxy & polyurethane flooring systems",
    eyebrow: "Painting & coatings",
    heroLead:
      "Forklift traffic, chemical washdowns, and thermal shock destroy generic concrete sealers. Maverick installs industrial resin screeds and coatings specified for your exposure class, with substrate preparation, dew-point discipline, and film-build verification treated as non-negotiable programme items, not line items to squeeze at the end of the job.",
    breadcrumbs: [
      { label: "Services", href: "/services" },
      { label: "Painting services", href: "/painting-services" },
      { label: "Epoxy flooring", href: "/painting/epoxy-floors" },
    ],
    schemaServiceName: "Industrial epoxy and polyurethane flooring",
    schemaServiceDescription:
      "Warehouse and factory resin flooring installation including surface preparation, epoxy and polyurethane screeds, slip resistance, and line marking in Gauteng.",
    sections: [
      {
        title: "Surface preparation is the real product",
        paragraphs: [
          "Most resin failures trace to laitance, oil, or vapour drive, not topcoat colour. We profile concrete to specified CSP, install mitigation when dew-point and readings demand it, and only mix resin when logs show it is safe to proceed.",
        ],
      },
      {
        title: "Resin technology selection",
        paragraphs: [
          "Solvent-free epoxy delivers extreme compressive strength and chemical resistance, ideal for warehouses, aviation hangars, and automotive facilities. Aliphatic polyurethane topcoats add UV stability and impact resistance on exterior walkways and sports flooring.",
          "Polyurethane-cement systems tolerate thermal shock and organic acids in abattoirs and bakeries; methyl methacrylate (MMA) ultra-rapid curing suits cold storage and rapid-turnaround commercial floors where shutdown windows are measured in hours.",
        ],
      },
      {
        title: "Line marking, demarcation, and ESD considerations",
        paragraphs: [
          "Logistics clients need lines that survive tyre scrub. Demarcation follows main field cure so ghosting does not appear; ESD or conductive builds are quoted only when earthing design and datasheets exist together.",
        ],
      },
      {
        title: "Programme and shutdown windows",
        paragraphs: [
          "Fast-cure weekends compress downtime but punish rushed prep. Published cure-before-traffic tables and environmental holds stay in the programme, if a hold is skipped, the warranty conversation is already over.",
        ],
      },
    ],
    caseAngles: [
      {
        title: "Cold storage expansion",
        summary:
          "Thermal shock–rated screeds replaced failed epoxy in a -18 °C edge zone with phased curtain wall protection.",
      },
      {
        title: "Chemical bund lining",
        summary:
          "Bund walls received compatible fibreglass-reinforced systems after spark-free surface prep in a live refinery zone partner-managed.",
      },
      {
        title: "E-commerce fulfilment hub",
        summary:
          "Line marking and colour zones were installed to 5S layout drawings with QA thickness maps filed for landlord handover.",
      },
    ],
    faqs: [
      {
        question: "Why do epoxy floors peel?",
        answer:
          "Usually moisture vapour, oil contamination, wrong primer, or applying outside datasheet temperature/humidity windows. Diagnosis prevents repeat spend.",
      },
      {
        question: "Can you coat damp slabs?",
        answer:
          "Only with engineered moisture mitigation systems, never by ignoring readings.",
      },
      {
        question: "How long before forklifts return?",
        answer:
          "Product- and temperature-specific. Fast-cure systems exist but cost more and still need proper prep.",
      },
      {
        question: "Do you provide slip ratings?",
        answer:
          "Yes, aggregate profiles are selected to documented slip resistance bands for wet/dry areas.",
      },
      {
        question: "Do you remove old coatings?",
        answer:
          "Failed layers are mechanically removed until sound concrete is exposed unless overcoat systems are tested and approved.",
      },
      {
        question: "Can you work at night only?",
        answer:
          "Night shifts are common for live facilities; noise and light curfews are written into method statements.",
      },
      {
        question: "What maintenance is required?",
        answer:
          "Manufacturer cleaning schedules exist; we hand over neutral pH cleaning guidance to avoid stripping plasticisers.",
      },
      {
        question: "Do you handle joints in floors?",
        answer:
          "Yes, we coordinate with expansion joint teams so resin fields do not bridge movement incorrectly.",
      },
      {
        question: "Are VOC certificates available?",
        answer:
          "Low-VOC systems can be specified for enclosed plants; datasheets accompany tender packs.",
      },
      {
        question: "What areas do you serve?",
        answer:
          "Gauteng industrial corridors, Midrand, Centurion, Kempton Park, Rosslyn, Wadeville, and similar nodes.",
      },
    ],
    relatedServices: [
      { href: "/painting/warehouse-painting", label: "Warehouse painting" },
      { href: "/painting/industrial", label: "Industrial painting" },
      { href: "/painting/road-marking", label: "Line marking" },
      { href: "/contact", label: "Request a flooring survey" },
    ],
  },

  "cemcrete-floors": {
    meta: {
      title: "Cemcrete Floor Contractors Gauteng | Decorative Cement Floors",
      description:
        "Cemcrete floor finishes for homes, offices, showrooms, and hospitality spaces in Gauteng: substrate preparation, colour samples, sealer selection, movement joints, and clean handover.",
      path: "/specialized-coatings/cemcrete-floors",
    },
    h1: "Cemcrete floor finishes for residential and commercial interiors",
    eyebrow: "Specialized coatings",
    heroLead:
      "Cemcrete-style cementitious floors are specified for a seamless, mineral finish, but they only perform when the slab, moisture profile, movement joints, and sealer system are handled as one specification. Maverick prepares and applies decorative cement floor systems with signed samples, realistic colour variation expectations, and maintenance guidance written into the handover.",
    breadcrumbs: [
      { label: "Services", href: "/services" },
      { label: "Specialized coatings", href: "/specialized-coatings" },
      { label: "Cemcrete floors", href: "/specialized-coatings/cemcrete-floors" },
    ],
    schemaServiceName: "Cemcrete floor finishes",
    schemaServiceDescription:
      "Decorative cementitious floor finishes, sealing, and substrate preparation for Gauteng homes and commercial interiors.",
    sections: [
      {
        title: "Substrate checks before the finish",
        paragraphs: [
          "Decorative cement floors telegraph the truth underneath. We check flatness, laitance, cracks, residual adhesives, and moisture before a finish is proposed, because a beautiful sample cannot rescue an unstable slab.",
        ],
      },
      {
        title: "Colour samples and finish expectations",
        paragraphs: [
          "Cement finishes are mineral products with natural movement in tone and burnish. We use sample panels and agreed sealers so owners approve the intended look before large fields are closed.",
        ],
      },
      {
        title: "Sealers, traffic, and maintenance",
        paragraphs: [
          "Residential living rooms, retail showrooms, and hospitality floors do not share the same abuse profile. Sealer selection follows cleaning chemicals, wet areas, abrasion, and expected maintenance intervals rather than a one-size-fits-all gloss level.",
        ],
      },
      {
        title: "Coordination with walls and skirtings",
        paragraphs: [
          "Floor edges, plinths, stair treads, and feature-wall returns need clean terminations. We coordinate these details with internal wall finishes and joinery so the cement finish reads intentional at handover.",
        ],
      },
    ],
    caseAngles: [
      {
        title: "Showroom cement floor",
        summary:
          "Sample-approved tone and satin sealer delivered a seamless retail floor with maintenance instructions for daily cleaning teams.",
      },
      {
        title: "Residential renovation",
        summary:
          "Old adhesive was mechanically removed before the decorative cement finish was applied room by room around live occupation.",
      },
      {
        title: "Hospitality foyer",
        summary:
          "Slip expectations and furniture abrasion drove sealer selection before final colour sign-off.",
      },
    ],
    faqs: [
      {
        question: "Is a Cemcrete floor the same as epoxy?",
        answer:
          "No. Cemcrete-style floors are decorative cementitious finishes, while epoxy floors are resin systems. The correct choice depends on traffic, look, cleaning, and moisture conditions.",
      },
      {
        question: "Can Cemcrete floors be used in bathrooms?",
        answer:
          "Often yes when the waterproofing, falls, and sealer are specified correctly. Wet rooms need detail review before coating starts.",
      },
      {
        question: "Will the colour be perfectly uniform?",
        answer:
          "No cementitious finish has the uniformity of vinyl or tiles. Sample panels set the acceptable tone range and natural movement.",
      },
      {
        question: "Do you seal the floor?",
        answer:
          "Yes. Sealer type is part of the specification and is chosen for traffic, cleaning chemicals, and desired sheen.",
      },
      {
        question: "Can you apply over tiles?",
        answer:
          "Sometimes, but only after bond and movement risk are assessed. Unstable tiles should be removed rather than hidden.",
      },
    ],
    relatedServices: [
      { href: "/painting/epoxy-floors", label: "Epoxy floors" },
      { href: "/painting/internal-walls", label: "Internal walls" },
      { href: "/specialized-coatings/wall-cladding", label: "Wall cladding" },
      { href: "/specialized-coatings", label: "Specialized coatings hub" },
    ],
  },

  "wall-cladding": {
    meta: {
      title: "Wall Cladding Contractors Gauteng | Feature & Exterior Walls",
      description:
        "Wall cladding preparation, coating, sealing, and maintenance for Gauteng homes, estates, and commercial buildings, including feature walls, facade cladding, and moisture-aware details.",
      path: "/specialized-coatings/wall-cladding",
    },
    h1: "Wall cladding preparation, coating, and maintenance",
    eyebrow: "Specialized coatings",
    heroLead:
      "Cladding fails at fixings, joints, cap edges, and moisture traps long before the field area looks tired. Maverick treats wall cladding as an envelope detail: clean substrates, compatible primers, movement-aware joints, and finish systems that suit whether the cladding is decorative, protective, internal, or exposed to Gauteng weather.",
    breadcrumbs: [
      { label: "Services", href: "/services" },
      { label: "Specialized coatings", href: "/specialized-coatings" },
      { label: "Wall cladding", href: "/specialized-coatings/wall-cladding" },
    ],
    schemaServiceName: "Wall cladding coating and maintenance",
    schemaServiceDescription:
      "Preparation, sealing, coating, and maintenance of decorative and external wall cladding systems in Gauteng.",
    sections: [
      {
        title: "Cladding condition and compatibility survey",
        paragraphs: [
          "We identify substrate type, coatings already present, open joints, rusting fixings, failed sealants, and water paths before recommending a coating or sealant system.",
        ],
      },
      {
        title: "Preparation around edges and joints",
        paragraphs: [
          "Successful cladding work depends on details: caps, reveals, control joints, and penetrations. These areas are cleaned, primed, and sealed before field coatings create false confidence.",
        ],
      },
      {
        title: "Feature walls and facade cladding",
        paragraphs: [
          "Internal feature cladding needs a different system from sun-exposed facade cladding. We separate aesthetic work from weather-facing envelope work so the finish and maintenance plan match the exposure.",
        ],
      },
      {
        title: "Handover and maintenance rhythm",
        paragraphs: [
          "Cladding stays attractive when cleaning methods and inspection intervals are clear. Handover notes flag soft joints, cleaning products to avoid, and areas to inspect after storm seasons.",
        ],
      },
    ],
    caseAngles: [
      {
        title: "Estate entrance feature wall",
        summary:
          "Decorative cladding was cleaned, sealed, and colour balanced with sample approval before trustee handover.",
      },
      {
        title: "Commercial facade cladding",
        summary:
          "Failed joints and fixings were repaired before a UV-stable coating refreshed the visible street elevation.",
      },
      {
        title: "Interior reception wall",
        summary:
          "Low-odour coatings and protection kept tenant operations open during the feature-wall refresh.",
      },
    ],
    faqs: [
      {
        question: "Do you install new wall cladding?",
        answer:
          "We assess each project scope. Maverick commonly prepares, seals, coats, and maintains cladding, and can coordinate installation partners where needed.",
      },
      {
        question: "Can cladding be painted?",
        answer:
          "Often yes, but primer and coating compatibility depend on the material and previous finish.",
      },
      {
        question: "Can you fix leaking cladding joints?",
        answer:
          "We can reseal and coordinate remedial details, but active structural or waterproofing failures must be diagnosed before decorative coatings proceed.",
      },
      {
        question: "Is wall cladding suitable outside?",
        answer:
          "Yes when the system is designed for exterior UV, rain, movement, and drainage. Interior-only finishes should not be pushed outside.",
      },
      {
        question: "Do you provide samples?",
        answer:
          "Yes. Mock-ups are recommended where texture, sheen, or colour variation affects approval.",
      },
    ],
    relatedServices: [
      { href: "/specialized-coatings/cemcrete-external-walls", label: "Cemcrete external walls" },
      { href: "/painting/external-walls", label: "External walls" },
      { href: "/painting/stucco-wall-coatings", label: "Stucco wall coatings" },
      { href: "/specialized-coatings/marmoran-wall-systems", label: "Marmoran wall systems" },
    ],
  },

  "cemcrete-external-walls": {
    meta: {
      title: "Cemcrete External Walls Gauteng | Decorative Exterior Wall Finishes",
      description:
        "Cemcrete external wall finishes for estates, homes, boundary walls, and commercial facades in Gauteng with crack preparation, weatherproof sealing, and sample-led colour control.",
      path: "/specialized-coatings/cemcrete-external-walls",
    },
    h1: "Cemcrete external wall finishes for Gauteng weather",
    eyebrow: "Specialized coatings",
    heroLead:
      "External Cemcrete-style wall finishes need more than a beautiful trowel texture. Highveld UV, wind-driven rain, parapet caps, cracks, and damp paths must be handled before the decorative cement finish and sealer are expected to perform. Maverick prepares, applies, and maintains exterior cementitious wall finishes with sample-led colour control and moisture-aware detailing.",
    breadcrumbs: [
      { label: "Services", href: "/services" },
      { label: "Specialized coatings", href: "/specialized-coatings" },
      { label: "Cemcrete external walls", href: "/specialized-coatings/cemcrete-external-walls" },
    ],
    schemaServiceName: "Cemcrete external wall finishes",
    schemaServiceDescription:
      "Exterior decorative cementitious wall finish preparation, application, sealing, and maintenance in Gauteng.",
    sections: [
      {
        title: "External wall diagnosis",
        paragraphs: [
          "We check rising damp, parapet waterproofing, open cracks, failed paint, and salts before applying cementitious finishes. Decorative systems should not be used to hide active water movement.",
        ],
      },
      {
        title: "Weather-exposed preparation",
        paragraphs: [
          "Exterior wall finishes depend on stable plaster, clean profiles, compatible primers, and joints that respect movement. Caps, sills, and reveals receive detail attention before broad elevations are finished.",
        ],
      },
      {
        title: "Colour, texture, and sealer control",
        paragraphs: [
          "Cementitious wall finishes can vary naturally with application and curing conditions. We agree sample panels, texture direction, and sealer sheen before full elevation work begins.",
        ],
      },
      {
        title: "Maintenance for boundary walls and facades",
        paragraphs: [
          "Boundary walls, estate entrances, and commercial facades need cleaning and inspection cycles. Handover notes identify sealant lines, cap details, and areas where irrigation or splashback may shorten maintenance intervals.",
        ],
      },
    ],
    caseAngles: [
      {
        title: "Estate boundary wall refresh",
        summary:
          "Moisture staining and cap cracks were corrected before a decorative cement finish was applied to public-facing walls.",
      },
      {
        title: "Home exterior feature wall",
        summary:
          "A sample-approved finish tied garden walls and facade returns into one consistent exterior palette.",
      },
      {
        title: "Commercial entrance facade",
        summary:
          "Weather-facing reveals and signage penetrations were sealed before the cementitious finish was handed over.",
      },
    ],
    faqs: [
      {
        question: "Can Cemcrete be used on outside walls?",
        answer:
          "Yes when the correct exterior system, preparation, waterproofing interfaces, and sealer are specified for the wall exposure.",
      },
      {
        question: "Will it stop damp?",
        answer:
          "No decorative wall finish should be sold as a damp cure. Rising damp, leaks, and failed caps must be repaired first.",
      },
      {
        question: "Can you match an existing Cemcrete wall?",
        answer:
          "We can sample and blend, but exact matches are affected by age, UV exposure, batch variation, and existing sealer condition.",
      },
      {
        question: "Does the wall need repainting first?",
        answer:
          "Usually failed coatings are removed or stabilised before a compatible cementitious system is applied.",
      },
      {
        question: "Do you do boundary walls?",
        answer:
          "Yes, including estate walls, entrances, garden walls, and commercial street-facing elevations.",
      },
    ],
    relatedServices: [
      { href: "/painting/external-walls", label: "External walls" },
      { href: "/specialized-coatings/wall-cladding", label: "Wall cladding" },
      { href: "/painting/stucco-wall-coatings", label: "Stucco wall coatings" },
      { href: "/damp-proofing/rising-damp-treatment", label: "Rising damp treatment" },
    ],
  },

  "hygienic-food-grade": {
    meta: {
      title: "HACCP Food-Grade Flooring Installers Gauteng | Maverick",
      description:
        "Polyurethane cement and seamless hygienic flooring for bakeries, abattoirs, and beverage plants: integral coving, thermal shock resistance, anti-slip profiles, and fast-cure weekend programmes.",
      path: "/specialized-coatings/hygienic-food-grade",
    },
    h1: "Hygienic & HACCP-aligned food-grade resin flooring",
    eyebrow: "Food & beverage plants",
    heroLead:
      "Auditors do not reward pretty topcoats, they reward integral coving, pinhole-free surfaces, drainage falls, and cleanability under real washdown temperatures. Maverick installs polyurethane-cement and compatible systems where thermal shock, fats, acids, and aggressive cleaning cycles demand more than thin-film epoxy house paint rebranded as “hygienic.”",
    breadcrumbs: [
      { label: "Services", href: "/services" },
      { label: "Specialized coatings", href: "/specialized-coatings" },
      { label: "Hygienic food-grade flooring", href: "/specialized-coatings/hygienic-food-grade" },
    ],
    schemaServiceName: "Hygienic food-grade resin flooring",
    schemaServiceDescription:
      "Food-safe seamless flooring with coving, drainage falls, and chemical resistance for HACCP-driven facilities in Gauteng.",
    sections: [
      {
        title: "HACCP, R638 & regulatory context",
        paragraphs: [
          "Food and beverage, pharmaceutical, and healthcare floors must be seamless, non-porous, and impervious to bacterial colonisation under R638, ISO 22002-1, and HACCP-driven facility programmes, Maverick supplies product evidence; facility certification remains the owner’s responsibility.",
        ],
      },
      {
        title: "Why coving details decide audits",
        paragraphs: [
          "Square internal corners trap biofilm. Integral coving, typically 50–300 mm high, eliminates 90° angles where pathogens and debris accumulate. We detail stainless or resin coves, radius transitions, and drain surrounds to hygiene drawings and photograph critical interfaces before screeds close them from view.",
        ],
      },
      {
        title: "Thermal shock from ovens, steam, and cold rooms",
        paragraphs: [
          "Process heat and cold-room edges punish standard epoxy. PU-cement and compatible systems are matched to real temperatures and cleaning chemistry, selection follows exposure tables, not marketing adjectives on a brochure.",
        ],
      },
      {
        title: "Weekend shutdown sequencing",
        paragraphs: [
          "MMA or fast-cure windows only work when Thursday prep is complete. Plant hygiene sign-offs, bund checks, and commissioning wipes are written as gates so Friday night is execution, not catching up on grinding.",
        ],
      },
      {
        title: "Compliance language (non-legal)",
        paragraphs: [
          "We reference HACCP and ISO hygiene principles as operational context only. Certification stays the facility’s job, we supply datasheets, film logs, and pull tests auditors typically expect from the installing contractor.",
        ],
      },
    ],
    caseAngles: [
      {
        title: "Commercial bakery oven line",
        summary:
          "Thermal-shock screed survived daily oven washdowns after failed DIY epoxy blistered within months.",
      },
      {
        title: "Abattoir weekend MMA programme",
        summary:
          "Anti-slip profiles and drainage upgrades completed in a 54-hour shutdown with QA pulls filed Monday morning.",
      },
      {
        title: "Bottling line chemical bund",
        summary:
          "Bund and walkway systems matched chemical matrix tables from the owner’s process engineer.",
      },
    ],
    faqs: [
      {
        question: "What makes a floor “HACCP compliant”?",
        answer:
          "Typically seamless construction, cleanable surfaces, appropriate drainage, coving, and slip control suited to wet processes, verified against facility programmes and auditor expectations. Maverick supplies product evidence; we do not certify the plant.",
      },
      {
        question: "PU cement vs epoxy in wet processing?",
        answer:
          "PU cement systems often tolerate thermal cycling and harsh cleaning better in wet food environments, final choice follows manufacturer exposure guidance.",
      },
      {
        question: "How high should coving be?",
        answer:
          "Heights follow hygienic detail drawings, commonly 100–150 mm in many food specs but project-specific.",
      },
      {
        question: "Can you work over tiled floors?",
        answer:
          "Usually requires removal or mechanical scarification and risk assessment, overlays on unstable tiles fail.",
      },
      {
        question: "What about drains?",
        answer:
          "Stainless trapped drains and surround detailing are coordinated with plumbers before screed pours.",
      },
      {
        question: "Do you provide slip certificates?",
        answer:
          "Pendulum or ramp testing can be arranged where specifications demand documented slip values.",
      },
      {
        question: "How do you control dust during prep?",
        answer:
          "HEPA-assisted grinding, negative air where possible, and food-safe containment mats in live plants.",
      },
      {
        question: "What warranties apply?",
        answer:
          "Manufacturer-backed warranties with cleaning discipline; CPA-safe wording in proposals.",
      },
      {
        question: "Can Maverick coordinate third-party QA?",
        answer:
          "Yes for film thickness and holiday detection on major installs.",
      },
      {
        question: "Do you service beverage and dairy?",
        answer:
          "Yes, chemical exposure tables guide resin selection for lactic and caustic washdown suites.",
      },
    ],
    relatedServices: [
      { href: "/painting/epoxy-floors", label: "Industrial epoxy & PU floors" },
      { href: "/specialized-coatings/industrial-corrosion-control", label: "Industrial corrosion control" },
      { href: "/painting/industrial", label: "Industrial & factory painting" },
      { href: "/blog/industrial/fast-curing-floors", label: "Fast-curing plant flooring guide" },
      { href: "/contact", label: "Book a plant walk-down" },
    ],
  },

  "marmoran-wall-systems": {
    meta: {
      title: "Marmoran & Decorative Wall Coating Applicators Gauteng | Maverick",
      description:
        "Licensed-class decorative wall systems, high-build textured finishes, and exterior protective coatings for estates and commercial façades, applied with manufacturer-approved primers and QA suitable for architect sign-off.",
      path: "/specialized-coatings/marmoran-wall-systems",
    },
    h1: "Marmoran-class decorative wall coating systems",
    eyebrow: "Premium wall finishes",
    heroLead:
      "High-build textured coatings fail from the primer up: alkali movement, crack bridging, and UV topcoat selection all matter. Maverick applies premium decorative systems using documented preparation, mock-ups, and wet-film control so architects and estate managers see predictable texture and colour stability, not patchy holidays after the first Highveld storm cycle.",
    breadcrumbs: [
      { label: "Services", href: "/services" },
      { label: "Specialized coatings", href: "/specialized-coatings" },
      { label: "Marmoran wall systems", href: "/specialized-coatings/marmoran-wall-systems" },
    ],
    schemaServiceName: "Decorative Marmoran wall coating application",
    schemaServiceDescription:
      "Application of high-build decorative exterior and interior wall coating systems for premium residential estates and commercial buildings in Gauteng.",
    sections: [
      {
        title: "Why mock-ups matter",
        paragraphs: [
          "Granule size, texture, and light angle change how colour reads. Signed sample panels go on scaffold lines before full façades so HOAs and architects lock the look with measurable acceptance, not arguments from the ground.",
        ],
      },
      {
        title: "Crack-bridging and movement",
        paragraphs: [
          "Decorative coats are not movement joints. Engineer-approved joint rehabs and fabrics land first where structures breathe; aesthetic coats follow so cracks do not telegraph through within one storm cycle.",
        ],
      },
      {
        title: "Estate security and access logistics",
        paragraphs: [
          "Inductions, escorts, and noise curfews fit high-security estates. Rope or mast climbers pair with coatings on tall features when temporary works engineers sign off the rigging philosophy.",
        ],
      },
      {
        title: "UV topcoats & maintenance calendars",
        paragraphs: [
          "Premium textures need UV-stable finishes and gentle cleaning rhythms. Handover states re-inspection dates and approved wash methods so estates budget maintenance before the granule wash-off surprises the HOA.",
        ],
      },
    ],
    caseAngles: [
      {
        title: "Waterfall estate feature villas",
        summary:
          "Multi-phase scaffolding and colour batch control delivered consistent granule exposure across 22 units.",
      },
      {
        title: "Hotel atrium refresh",
        summary:
          "Low-odour systems and night shifts prevented guest complaints while maintaining film-build logs.",
      },
      {
        title: "Retail flagship rain-screen zone",
        summary:
          "Detail reworks at penetrations preceded topcoat to stop streaking on textured planes.",
      },
    ],
    faqs: [
      {
        question: "Are you licensed Marmoran applicators?",
        answer:
          "Maverick applies manufacturer-approved decorative systems; specific brand credentials should be confirmed during tender, we do not claim exclusive licences without current paperwork.",
      },
      {
        question: "How long do textured coatings last?",
        answer:
          "Lifespan depends on UV topcoat quality, maintenance, and detailing. We specify maintenance re-coat windows honestly.",
      },
      {
        question: "Can you match existing estate palettes?",
        answer:
          "Yes via controlled sampling; batching records minimise drift across phases.",
      },
      {
        question: "What about cracks in plaster?",
        answer:
          "Structural or dynamic cracks need remedial plans; decorative coats alone will telegraph failures.",
      },
      {
        question: "Do you waterproof before texture?",
        answer:
          "Where rising damp or leaks exist, moisture remediation precedes decorative programmes.",
      },
      {
        question: "Can rope access apply wall textures?",
        answer:
          "Yes on suitable elevations where temporary works engineers approve rigs.",
      },
      {
        question: "What maintenance is needed?",
        answer:
          "Gentle low-pressure washing and periodic topcoat refresh per manufacturer guidance.",
      },
      {
        question: "Do you issue warranties?",
        answer:
          "Manufacturer-backed coating warranties where systems are installed to full stack specifications.",
      },
      {
        question: "Interior feature walls?",
        answer:
          "Yes, humidity control and primer systems differ from exterior; we scope accordingly.",
      },
      {
        question: "Lead times for materials?",
        answer:
          "Imported texture components may require ordering windows; programmes reflect realistic supply chains.",
      },
    ],
    relatedServices: [
      { href: "/painting/stucco-wall-coatings", label: "Stucco & wall coatings" },
      { href: "/painting/high-volume-commercial-painting", label: "High-volume commercial painting" },
      { href: "/access-solutions/rope-access-painting", label: "Rope access façade work" },
      { href: "/specialized-coatings", label: "Specialized coatings hub" },
    ],
  },

  "industrial-corrosion-control": {
    meta: {
      title: "Industrial Corrosion Control & Steel Coatings | Gauteng",
      description:
        "Structural steel, silo, tank, and plant corrosion protection using zinc-rich primers, epoxies, and polyurethanes with blast preparation, DFT verification, and shutdown-sensitive programmes across Gauteng industrial nodes.",
      path: "/specialized-coatings/industrial-corrosion-control",
    },
    h1: "Industrial corrosion control & protective coating systems",
    eyebrow: "Specialized coatings",
    heroLead:
      "Corrosion is a balance-sheet problem before it is an aesthetic one. Maverick applies protective coating stacks matched to exposure class, with surface preparation, recoat windows, and film-build documentation that survives insurer and engineer scrutiny when assets fail in service.",
    breadcrumbs: [
      { label: "Services", href: "/services" },
      { label: "Specialized coatings", href: "/specialized-coatings" },
      { label: "Industrial corrosion control", href: "/specialized-coatings/industrial-corrosion-control" },
    ],
    schemaServiceName: "Industrial corrosion control and protective coatings",
    schemaServiceDescription:
      "Corrosion protection for structural steel, plant equipment, silos, and chemical exposures using high-performance coating systems in Gauteng.",
    sections: [
      {
        title: "Surface preparation scales with exposure",
        paragraphs: [
          "Hand prep suits mild atmospheres; blast or mechanical prep suits aggressive cells. Zinc-rich primers never ship over flash rust unless the specification explicitly allows, we protect balance sheets from shortcut metal prep.",
        ],
      },
      {
        title: "System stacks, not single coats",
        paragraphs: [
          "Zinc-rich, epoxy, polyurethane, and high-temperature films build per engineer datasheets. DFT maps, repair notes, and stripe coats are filed so third-party QA or insurers can reconstruct what was applied where.",
        ],
      },
      {
        title: "Bunds, tanks, and chemical exposures",
        paragraphs: [
          "Chemical matrices drive lining choice alongside flooring packages. We book third-party hold points when clients appoint NACE-minded inspectors and sequence repairs around cure windows the process cannot ignore.",
        ],
      },
      {
        title: "Shutdown coordination & hot-work discipline",
        paragraphs: [
          "Live plants need hot-work permits, gas-free certificates, and confined-space plans that match daily reality. Night crews extend windows only when those controls stay in force, no silent trade-off on safety files.",
        ],
      },
    ],
    caseAngles: [
      {
        title: "Silo exterior corrosion arrest",
        summary:
          "Blast-recycle containment prevented environmental complaints while a zinc-rich multicoat stack was applied between planned maintenance outages.",
      },
      {
        title: "Chemical plant pipe rack",
        summary:
          "Epoxy-polyurethane stacks applied with DFT logs filed for insurer renewal documentation on a C5-I inland exposure programme.",
      },
      {
        title: "Tank farm cathodic-ready prep",
        summary:
          "Stripe coats and holiday-tested films on bund-adjacent steel with third-party hold points before process restart.",
      },
    ],
    faqs: [
      {
        question: "Do you blast clean?",
        answer:
          "We partner certified blasting where specifications demand; Maverick manages coating application QA.",
      },
      {
        question: "What systems do you apply?",
        answer: "Zinc-rich primers, epoxies, polyurethanes, and high-temperature silicones per engineer datasheets.",
      },
      {
        question: "Can you work in live plants?",
        answer:
          "Often yes with hot-work controls and containment; risk assessments define no-go zones.",
      },
      {
        question: "Do you provide DFT reports?",
        answer: "Yes, elcometer logs and repair maps are standard on QA scopes.",
      },
      {
        question: "How does this differ from factory painting?",
        answer:
          "Corrosion control focuses on protective stacks for steel and chemical exposure; factory painting may include broader interior programmes. See our industrial painting spoke for full plant scopes.",
      },
    ],
    relatedServices: [
      { href: "/painting/epoxy-floors", label: "Epoxy flooring" },
      { href: "/painting/industrial", label: "Industrial & factory painting" },
      { href: "/blog/industrial/zinc-primer-corrosion-control", label: "Corrosion technical guide" },
      { href: "/specialized-coatings", label: "Specialized coatings hub" },
    ],
  },

  "body-corporate": {
    meta: {
      title: "Body Corporate Painting Contractors | Johannesburg & Pretoria",
      description:
        "Sectional-title exterior painting, STSMA-aligned maintenance docs, rope access options, and independent QA for Gauteng complexes and estates.",
      path: "/painting/body-corporate",
    },
    h1: "Body corporate & sectional-title painting contractors",
    eyebrow: "Commercial painting",
    heroLead:
      "Trustees do not buy “paint.” They buy defensible decisions: scopes that align with 10-year maintenance thinking, safety files residents can scrutinise, photographic evidence for insurers, and coating systems that survive Highveld UV and driving rain. Maverick packages sectional-title programmes with phasing, access strategy, and QA artefacts procurement teams can file without embarrassment.",
    breadcrumbs: [
      { label: "Services", href: "/services" },
      { label: "Painting services", href: "/painting-services" },
      { label: "Body corporate painting", href: "/painting/body-corporate" },
    ],
    schemaServiceName: "Body corporate and sectional title painting",
    schemaServiceDescription:
      "Large-scale sectional-title exterior painting and maintenance programmes with rope access and QA documentation in Gauteng.",
    sections: [
      {
        title: "STSMA, reserve funds, and maintenance realism",
        paragraphs: [
          "PMR 22 expects ten-year maintenance thinking funded from reserves. Our scopes describe exterior painting cycles in plain language so trustees map cash flow without surprise special levies after the first storms.",
        ],
      },
      {
        title: "Exclusive-use balconies and complex ownership edges",
        paragraphs: [
          "Balcony failures sit on technical boundaries, not legal ones we adjudicate. Site reports describe causes and interfaces so attorneys and agents can route decisions with moisture evidence in the file.",
        ],
      },
      {
        title: "Access: scaffold vs rope vs boom",
        paragraphs: [
          "Tall blocks often suit IRATA rope where certified anchors exist, shrinking street scaffold and estate security friction. We pair rope, MEWPs, and conventional scaffold for hoisting, overspray control, and rescue, not whichever access method quoted lowest.",
        ],
      },
      {
        title: "Resident disruption protocols",
        paragraphs: [
          "Dust control, window protection, lift lobby sealing, and bay rotation sit in the method statement alongside noise curfews and estate rules, written as contractual obligations residents can track week to week.",
        ],
      },
    ],
    caseAngles: [
      {
        title: "Three-phase Sandton repaint",
        summary:
          "Cash-flow phasing matched trustee resolutions; rope crews handled towers while podiums used MEWPs.",
      },
      {
        title: "Centurion townhouse estate",
        summary:
          "Substrate prep at balcony edges was completed before topcoats to stop repeat paint failures.",
      },
      {
        title: "Pretoria east legacy complex",
        summary:
          "Independent QA film maps accompanied manufacturer warranties handed to the new managing agent.",
      },
    ],
    faqs: [
      {
        question: "Who is responsible for exterior painting?",
        answer:
          "Generally common property is the body corporate’s maintenance mandate, but exclusive-use areas can differ. Maverick documents technical scope boundaries for your attorney/managing agent to interpret.",
      },
      {
        question: "Do you help with 10-year maintenance plans?",
        answer:
          "We supply condition data and photographic logs useful for plan updates, not legal drafting of PMR documents.",
      },
      {
        question: "Can you work without scaffolding?",
        answer:
          "Often partially, using rope access on suitable façades. Some zones still require scaffold or booms for safe material hoisting.",
      },
      {
        question: "What guarantees apply?",
        answer:
          "Manufacturer coating warranties with maintenance; workmanship terms are defined per contract.",
      },
      {
        question: "How do you handle colour changes?",
        answer:
          "Special resolutions may be required for material aesthetic changes, Maverick supplies samples and schedules voting windows when requested.",
      },
      {
        question: "What safety files are provided?",
        answer:
          "Appointments, baseline risk assessments, fall plans where work at height occurs, and COIDA-related documentation as applicable to the appointed contractor model.",
      },
      {
        question: "Do you paint roofs during sectional-title programmes?",
        answer:
          "Yes when scopes combine; Maverick sequences roof coating prep before final aesthetic coats unless engineering dictates otherwise.",
      },
      {
        question: "Can tenants remain in occupation?",
        answer:
          "Usually yes, with dust and access management. Sensitive faces may require temporary relocation during localized chemical stripping.",
      },
      {
        question: "What payment terms exist?",
        answer:
          "Milestone billing aligned to PMR resolutions is common; specifics are commercial.",
      },
      {
        question: "What does body corporate exterior painting cost per m² in Gauteng?",
        answer:
          "Indicative exterior repaint rates often fall between roughly R60 and R120 per m² for standard acrylic systems on sound substrates, rising with rope access, substrate prep, and premium coatings. Maverick quotes after measured surveys and risk registers, not generic m² bait pricing.",
      },
    ],
    relatedServices: [
      { href: "/painting/external-walls", label: "External wall painting" },
      { href: "/access-solutions/rope-access-painting", label: "Rope access painting" },
      { href: "/painting/roof-painting", label: "Roof painting" },
      { href: "/solutions/for-body-corporates", label: "Body corporate solutions hub" },
    ],
  },

  "industrial-painting": {
    meta: {
      title: "Industrial & Factory Painting Contractors | Gauteng",
      description:
        "Factory and plant painting across Gauteng — production halls, MEWP access, safety demarcation, and shutdown phasing with independent QA.",
      path: "/painting/industrial",
    },
    h1: "Industrial & factory painting programmes",
    eyebrow: "Industrial & facilities",
    heroLead:
      "Factory painting is a production schedule problem first and a colour chart second. Maverick plans MEWP access, night shifts, hygiene containment, and recoat windows so lines restart on agreed dates, while coordinating corrosion specialists when steel protection needs a dedicated protective stack.",
    breadcrumbs: [
      { label: "Services", href: "/services" },
      { label: "Painting services", href: "/painting-services" },
      { label: "Industrial painting", href: "/painting/industrial" },
    ],
    schemaServiceName: "Industrial painting and corrosion control",
    schemaServiceDescription:
      "Industrial facility painting, structural steel protection, and high-performance coatings for factories and infrastructure in Gauteng.",
    sections: [
      {
        title: "Production halls, lines, and occupied interiors",
        paragraphs: [
          "We phase masking, ventilation, and low-VOC systems so forklifts and hygiene audits stay on track. Colour-coded safety demarcation follows client SANS-style conventions where specified, with stripe coats and DFT logs filed for facility inductions.",
        ],
      },
      {
        title: "Shutdown windows and production safety",
        paragraphs: [
          "Hot works, confined spaces, and food-plant hygiene lines go into daily instructions. Night crews compress calendars only where cure holds and permits stay valid, no silent compromise on OHS gates.",
        ],
      },
      {
        title: "When to pair with corrosion control",
        paragraphs: [
          "Exposed structural steel, silos, and chemical pipe racks often need dedicated corrosion-protection coating stacks. Maverick keeps single-point accountability by sequencing factory interiors and external steel scopes under one programme manager.",
        ],
      },
      {
        title: "QA records & specifier sign-off",
        paragraphs: [
          "DFT maps, stripe-coat notes, and batch records build the handover pack insurers and engineers expect after outages. Defect lists and repair cycles close before demob so plants restart without arguments about touch-up zones.",
        ],
      },
    ],
    caseAngles: [
      {
        title: "Isando logistics hall repaint",
        summary:
          "HEA airless fields and aisle phasing kept receiving bays open on a rotating lane plan through a two-week outage window.",
      },
      {
        title: "Food plant hygiene repaint",
        summary:
          "Low-odour systems and weekend shifts met landlord handover before a franchise hygiene audit, coordinated with resin flooring on adjacent bays.",
      },
      {
        title: "West Rand manufacturing floor demarcation",
        summary:
          "Safety colour coding and machine-base protection refreshed during a planned maintenance shutdown with COIDA-ready method statements.",
      },
    ],
    faqs: [
      {
        question: "Do you blast clean?",
        answer:
          "We subcontract or partner certified blasting where specifications demand; Maverick manages coating application QA.",
      },
      {
        question: "What systems do you apply?",
        answer:
          "Zinc-rich primers, epoxies, polyurethanes, and high-temperature silicones per engineer datasheets.",
      },
      {
        question: "Can you work live in plants?",
        answer:
          "Often yes with hot-work controls and food-safe containment, risk assessments define no-go zones.",
      },
      {
        question: "Do you line chemical bunds?",
        answer:
          "Yes in coordination with flooring and FRP specialists when chemical matrices demand.",
      },
      {
        question: "What is your service footprint?",
        answer:
          "Gauteng industrial hubs with mobilisation to adjacent provinces on large tenders.",
      },
      {
        question: "Do you provide dft reports?",
        answer:
          "Yes, elcometer logs and repair maps are standard on QA scopes.",
      },
      {
        question: "How do you handle lead paint?",
        answer:
          "Where legacy lead is suspected, testing and compliant removal pathways are planned, never ad-hoc grinding without controls.",
      },
      {
        question: "Can Maverick manage sub-contractors?",
        answer:
          "Yes, single-point accountability is available for multi-trade industrial packages.",
      },
      {
        question: "What about colour coding for safety?",
        answer:
          "Demarcation colours follow SANS 10400-S style conventions where clients specify.",
      },
      {
        question: "Insurance documentation?",
        answer:
          "COIDA, public liability, and method statements are bundled for facility inductions.",
      },
    ],
    relatedServices: [
      { href: "/painting/external-walls", label: "External wall painting" },
      { href: "/painting/epoxy-floors", label: "Industrial resin flooring" },
      { href: "/painting/warehouse-painting", label: "Warehouse painting" },
      { href: "/blog/industrial/zinc-primer-corrosion-control", label: "Corrosion technical guide" },
      { href: "/contact", label: "Request an industrial survey" },
    ],
  },

  "roof-painting": {
    meta: {
      title: "Roof Painting & Tile Restoration Contractors Gauteng | Maverick",
      description:
        "Gauteng roof painting: heat-reflective coatings, tile restoration, IBR metal systems, prep, rust treatment, and membrane-compatible stacks.",
      path: "/painting/roof-painting",
    },
    h1: "Roof painting & tile restoration",
    eyebrow: "Commercial painting",
    heroLead:
      "Roof coatings are durability and energy decisions, not colour decisions. Maverick specifies heat-reflective and weather-resistant systems compatible with underlying membranes, with preparation, rust treatment, and film-build discipline suited to Gauteng UV and storm cycles.",
    breadcrumbs: [
      { label: "Services", href: "/services" },
      { label: "Painting services", href: "/painting-services" },
      { label: "Roof painting", href: "/painting/roof-painting" },
    ],
    schemaServiceName: "Roof painting and tile restoration",
    schemaServiceDescription:
      "Professional roof painting, tile restoration, and heat-reflective coating application for residential and commercial buildings in Gauteng.",
    sections: [
      {
        title: "Tile roof restoration",
        paragraphs: [
          "Cracked tiles, tired bedding, and UV-failed coatings are sorted before any topcoat. Breathable, UV-stable films only proceed once substrates are sound so the refresh lasts more than one Highveld summer.",
        ],
      },
      {
        title: "Heat-reflective coatings",
        paragraphs: [
          "Reflective stacks reduce heat pick-up on top-floor units when products match tile or membrane compatibility. We confirm primer and topcoat stacks with datasheets so reflective paint remains compatible with existing membrane interfaces.",
        ],
      },
      {
        title: "IBR & corrugated metal roofs",
        paragraphs: [
          "Rust conversion, zinc-rich primers, and durable topcoats follow access schedules, rope, MEWP, or scaffold, for safe handling of sheets and drum weights at height.",
        ],
      },
      {
        title: "Membrane-compatible coatings & warranty interfaces",
        paragraphs: [
          "Reflective or trafficable protection courses can extend membrane UV life when engineers specify compatible topcoats. We sequence cure, cleanliness, and manufacturer approvals so coatings do not void existing membrane warranties.",
        ],
      },
    ],
    caseAngles: [
      {
        title: "Sectional-title tile refresh",
        summary:
          "Phased roof halves matched trustee cash flow; heat-reflective topcoat specified for top-storey units.",
      },
      {
        title: "Industrial IBR corrosion arrest",
        summary:
          "Rust conversion and multicoat stack applied during a planned maintenance shutdown.",
      },
      {
        title: "Membrane-compatible reflective topcoat",
        summary:
          "Reflective coating applied after substrate prep and cure to extend UV life on a flat concrete roof.",
      },
    ],
    faqs: [
      {
        question: "Can you paint over a membrane-treated flat roof?",
        answer:
          "Often yes with compatible reflective systems; Maverick confirms manufacturer approval before coating.",
      },
      {
        question: "Do you repair cracked tiles?",
        answer: "Yes, replacement and bedding repairs precede coating where failures are active.",
      },
      {
        question: "What is the cost per m²?",
        answer:
          "Pricing depends on access, rust treatment, and system type. Site measurement drives quotes.",
      },
      {
        question: "How long do roof coatings last?",
        answer:
          "Manufacturer maintenance calendars apply; we document cleaning and re-coat intervals at handover.",
      },
      {
        question: "Is rope access used on roofs?",
        answer: "Where anchor certification and geometry allow, rope can reduce scaffold footprints.",
      },
      {
        question: "What roof types do you coat?",
        answer:
          "Concrete tiles, IBR/corrugated metal, and selected flat surfaces with engineer-approved stacks; incompatible substrates are flagged before mobilisation.",
      },
      {
        question: "Do you treat rust on metal roofs?",
        answer:
          "Yes, rust conversion and zinc-rich primers precede topcoats when specifications require documented film build.",
      },
      {
        question: "When should a roof not be painted?",
        answer:
          "Active leaks, widespread tile failure, or uncured repairs should be resolved before coating; we document hold points rather than mask defects.",
      },
    ],
    relatedServices: [
      { href: "/painting/body-corporate", label: "Body corporate painting" },
      { href: "/access-solutions/rope-access-painting", label: "Rope access painting" },
      { href: "/painting/external-walls", label: "External wall painting" },
      { href: "/painting-services", label: "Painting services hub" },
    ],
  },

  "stucco-wall-coatings": {
    meta: {
      title: "Stucco & Specialized Wall Coatings Gauteng | Maverick",
      description:
        "Stucco and elastomeric wall coatings for Gauteng estates and commercial façades — mock-ups, breathable systems, and Highveld UV durability.",
      path: "/painting/stucco-wall-coatings",
    },
    h1: "Stucco & specialized wall coatings",
    eyebrow: "Commercial painting",
    heroLead:
      "Stucco and high-build wall coatings demand substrate discipline: lath, scratch coats, movement joints, and vapor permeability all affect longevity. Maverick applies monolithic masonry finishes and elastomeric systems with mock-ups and documented preparation so estates and architects receive predictable texture and weather resistance.",
    breadcrumbs: [
      { label: "Services", href: "/services" },
      { label: "Painting services", href: "/painting-services" },
      { label: "Stucco & wall coatings", href: "/painting/stucco-wall-coatings" },
    ],
    schemaServiceName: "Stucco and specialized wall coating application",
    schemaServiceDescription:
      "Stucco application, re-dash restoration, and elastomeric wall coating systems for residential estates and commercial buildings in Gauteng.",
    sections: [
      {
        title: "Traditional 3-coat systems",
        paragraphs: [
          "Lath, scratch, brown, and finish build a monolithic shell only when movement joints and drainage are respected first. We do not bridge structural joints with decorative coats and expect them to survive thermal swing.",
        ],
      },
      {
        title: "Re-dash & restoration",
        paragraphs: [
          "Hairline fatigue and colour fade often accept acrylic-modified finishes when substrates stay sound. Targeted re-dash avoids full removal budgets while still restoring water shedding at caps and sills.",
        ],
      },
      {
        title: "Texture options and mock-ups",
        paragraphs: [
          "Float, lace, dash, and smooth finishes change glare and perceived colour. Signed panels pre-approve granule exposure before the hoist moves so estates see the finished plane under real sky, not a brochure swatch.",
        ],
      },
      {
        title: "Moisture & movement remedial interfaces",
        paragraphs: [
          "Rising damp, leaks, or dynamic cracks need remedial plans before texture; Maverick coordinates prep sequencing with other trades so finishes are not asked to hide defects they cannot bridge.",
        ],
      },
    ],
    caseAngles: [
      {
        title: "Estate re-dash programme",
        summary:
          "Acrylic-modified finish restored colour uniformity across 18 villas without full scaffold on secondary elevations.",
      },
      {
        title: "Commercial elastomeric upgrade",
        summary:
          "High-build crack-bridging coating specified after engineer-approved joint repairs at podium level.",
      },
      {
        title: "New-build stucco feature walls",
        summary:
          "3-coat system with vapor-permeable topcoat matched to architect specification and QA film logs.",
      },
    ],
    faqs: [
      {
        question: "Is stucco suitable for Gauteng climate?",
        answer:
          "Yes when vapor permeability, UV topcoats, and movement detailing are specified correctly.",
      },
      {
        question: "Can you repair hairline cracks?",
        answer:
          "Elastomeric systems can bridge minor movement; structural cracks require remedial scopes first.",
      },
      {
        question: "How does stucco relate to Marmoran?",
        answer:
          "Both are high-build decorative systems; Marmoran is a premium textured product class. Maverick applies both where specified.",
      },
      {
        question: "Do you provide texture samples?",
        answer: "Yes, mock-up panels are standard on estate and architect-led projects.",
      },
      {
        question: "Interior stucco?",
        answer: "Yes, humidity and primer stacks differ from exterior; scopes are separated accordingly.",
      },
      {
        question: "How long do stucco finishes last?",
        answer:
          "Lifespan depends on substrate movement, moisture control, and maintenance; we document cleaning and re-coat guidance at handover.",
      },
      {
        question: "Do you work on sectional-title estates?",
        answer:
          "Yes, with phasing, access strategy, and trustee-friendly QA records aligned to body corporate programmes.",
      },
      {
        question: "Can stucco be applied over painted walls?",
        answer:
          "Sometimes after adhesion tests and specified primers; unsound paint or active moisture must be resolved first.",
      },
    ],
    relatedServices: [
      { href: "/painting/external-walls", label: "External wall painting" },
      { href: "/painting/body-corporate", label: "Body corporate painting" },
      { href: "/access-solutions/rope-access-painting", label: "Rope access painting" },
      { href: "/painting-services", label: "Painting services hub" },
    ],
  },

  "rope-access-painting": {
    meta: {
      title: "Rope Access Painting & High-Level Maintenance Gauteng | Maverick",
      description:
        "IRATA rope access façade painting in Gauteng: rescue plans, PPE discipline, and programme savings versus scaffold-only high-rise programmes.",
      path: "/access-solutions/rope-access-painting",
    },
    h1: "Rope access painting & difficult-access maintenance",
    eyebrow: "High access solutions",
    heroLead:
      "Scaffold is sometimes essential, but often expensive, slow to erect in secure estates, and visually dominant. Industrial rope access (abseil) methods can shrink temporary works footprints when engineering and weather windows align. Maverick combines remedial painters with rope crews under documented rescue and rigging plans, not informal harness use.",
    breadcrumbs: [
      { label: "Services", href: "/services" },
      { label: "Access solutions", href: "/access-solutions" },
      { label: "Rope access painting", href: "/access-solutions/rope-access-painting" },
    ],
    schemaServiceName: "Rope access painting and high access maintenance",
    schemaServiceDescription:
      "Industrial rope access façade painting and high-level coating application for multi-storey buildings in Gauteng.",
    sections: [
      {
        title: "When rope access wins commercially",
        paragraphs: [
          "Tall repeats, balcony grids, straight curtain walls, deep parapets, often favour rope once anchor registers exist. We compare scaffold, rope, and boom NPV with security, pavement, and programme risk in the same spreadsheet.",
        ],
      },
      {
        title: "Safety files trustees expect",
        paragraphs: [
          "Rescue plans, rigging inspections, training logs, and competent-person appointments travel with BC packs. IRATA credentials are named current for the subcontractor actually on the ropes, not a generic slide deck.",
        ],
      },
      {
        title: "Prep sequencing before topcoats",
        paragraphs: [
          "Access gets crews to the work; it does not replace coating discipline. Substrate prep, repairs, and topcoats are ordered so cured films are not torn by a later phase rushing to demobilise access.",
        ],
      },
      {
        title: "Weather holds & programme float",
        paragraphs: [
          "Wind, lightning, and wet substrates halt rope work under sane rules. Programmes include float days and secondary tasks so a blown Monday does not collapse the compliance file or the trustee update on Friday.",
        ],
      },
    ],
    caseAngles: [
      {
        title: "High-rise repaint with live parking",
        summary:
          "Rope stages cleared the podium faster than scaffold would have allowed given crane lane constraints.",
      },
      {
        title: "High-rise façade repaint",
        summary:
          "Rope crews completed elevation coats with documented film build while podium zones used MEWP access.",
      },
      {
        title: "Hotel tower night shifts",
        summary:
          "Low-noise prep and captive lifts protected guest experience while maintaining film-build QA.",
      },
    ],
    faqs: [
      {
        question: "Is rope access legal in South Africa?",
        answer:
          "Yes when executed under OHS fall protection regulations with competent supervision, approved anchors, and rescue provisions. Maverick follows appointed specialist protocols.",
      },
      {
        question: "Do you employ IRATA technicians?",
        answer:
          "Maverick uses vetted rope subcontractors or partners; certification levels are confirmed per project and named in safety files when required.",
      },
      {
        question: "What if anchors do not exist?",
        answer:
          "Structural engineers may specify new anchor arrays or alternative access, we do not improvise anchors.",
      },
      {
        question: "Can rope access carry heavy materials?",
        answer:
          "Lighter tools and coatings yes; bulk materials often need hoists or building lifts, logistics are planned.",
      },
      {
        question: "What weather stops rope work?",
        answer:
          "Wind, lightning, and wet substrates typically halt work; programmes include float.",
      },
      {
        question: "How does insurance work?",
        answer:
          "Public liability and subcontractor COIDA documentation is supplied for induction; specifics are commercial.",
      },
      {
        question: "Can residents stay?",
        answer:
          "Usually yes; barricades and debris nets protect pavements; noise curfews apply.",
      },
      {
        question: "Do you paint interior atriums via rope?",
        answer:
          "Yes where rigging points and finishes allow controlled descents.",
      },
      {
        question: "Scaffold still needed?",
        answer:
          "Sometimes for heavy substrate removal or where rope rigging is impractical, we recommend hybrid models honestly.",
      },
      {
        question: "How do I request a rope survey?",
        answer:
          "Contact Maverick with elevation photos and architect drawings if available; we schedule anchor inspections with partners.",
      },
    ],
    relatedServices: [
      { href: "/painting/body-corporate", label: "Body corporate painting" },
      { href: "/painting/external-walls", label: "External wall painting" },
      { href: "/painting/roof-painting", label: "Roof painting" },
      { href: "/access-solutions", label: "Access solutions overview" },
    ],
  },

  "commercial-painting": {
    meta: {
      title: "Commercial & Healthcare Painting Contractors Gauteng | Maverick",
      description:
        "Low-VOC and antimicrobial painting for Gauteng offices, clinics, and retail — occupied-building phasing and compliance handover packs.",
      path: "/painting/commercial-painting",
    },
    h1: "Commercial & healthcare painting contractors",
    eyebrow: "Commercial painting",
    heroLead:
      "Healthcare facilities, surgical suites, pharmaceutical labs, and commercial food preparation areas require regulated coatings, not standard interior emulsion. Maverick applies low-VOC and permanently active antimicrobial systems (such as silver-ion technology) that resist scrubbing, maintain adhesion on damp substrates, and withstand repeated chemical disinfection without outgassing toxins into occupied air-handling zones.",
    breadcrumbs: [
      { label: "Services", href: "/services" },
      { label: "Painting services", href: "/painting-services" },
      { label: "Commercial painting", href: "/painting/commercial-painting" },
    ],
    schemaServiceName: "Commercial and healthcare painting",
    schemaServiceDescription:
      "Low-VOC commercial interior and sensitive-environment coating programmes in Gauteng with compliance documentation.",
    sections: [
      {
        title: "Antimicrobial & hygienic coating technology",
        paragraphs: [
          "Modern hygienic commercial coatings embed permanently active antimicrobial and antiviral systems, commonly silver-ion technology, that disrupt microbial cell membranes on contact, eliminating up to 99.9% of bacteria including E. coli and inhibiting mould growth.",
          "Beyond pathogen control, these films must exhibit extreme scrub resistance, tenacious adhesion on damp substrates, and tolerance of harsh disinfection protocols without losing sheen or outgassing toxic compounds into HVAC systems.",
        ],
      },
      {
        title: "Low-VOC & sensitive environments",
        paragraphs: [
          "Schools, clinics, dense offices, and hotel wings receive ultra-low or zero-VOC stacks with documented recoat windows and ventilation plans aligned to air-handling schedules, not calendar guesses about when odours will clear.",
          "Where occupancy cannot pause, we phase containment hoardings, negative air, and wet-edge control so trading floors and wards keep operating while coatings cure to manufacturer limits.",
        ],
      },
      {
        title: "Managed disruption & infection-control sequencing",
        paragraphs: [
          "After-hours phases, lift-lobby sealing, and noise curfews are contractual method-statement items. Infection-control stakeholders receive zone maps showing which areas reopen only after cure verification, not verbal assurances from site.",
        ],
      },
      {
        title: "Compliance documentation & independent QA",
        paragraphs: [
          "Datasheets, batch references, film-build logs, and QA checkpoints travel in handover packs property and clinical teams can file. Major refurbishments can appoint third-party film or holiday inspection with coordinated hold points.",
        ],
      },
      {
        title: "Gauteng commercial nodes we serve",
        paragraphs: [
          "Programmes mobilise across Sandton, Midrand, Centurion, Pretoria East, the East Rand logistics corridor (Isando, Spartan, Kempton Park), and South Rand sectional-title and light-industrial nodes where occupied-building constraints dominate procurement.",
        ],
      },
    ],
    caseAngles: [
      {
        title: "Healthcare suite refresh",
        summary:
          "Antimicrobial topcoats applied in phased wards with HEPA containment, low-VOC stacks, and audit-friendly batch and film-build records for infection-control review.",
      },
      {
        title: "Corporate campus repaint",
        summary:
          "Low-odour systems executed floor-by-floor over six weekends without tenant relocation; independent QA witnessed critical wet-film checkpoints.",
      },
      {
        title: "Retail flagship night programme",
        summary:
          "Night-shift application protected trading hours while achieving specified film build on high-visibility customer zones.",
      },
    ],
    faqs: [
      {
        question: "Do you work in occupied hospitals and clinics?",
        answer:
          "Yes, with containment, ventilation plans, phased areas, and infection-control sequencing agreed before mobilisation.",
      },
      {
        question: "What antimicrobial paints do you specify?",
        answer:
          "Manufacturer-approved hygienic systems with documented antimicrobial performance, selected per substrate survey and facility audit expectations, not generic interior emulsion.",
      },
      {
        question: "Can you provide VOC and product compliance certificates?",
        answer:
          "Yes, datasheets, batch records, and film-build logs are included in handover packs for property and clinical stakeholders.",
      },
      {
        question: "How do you minimise Healthcare-Associated Infection risk during works?",
        answer:
          "Containment, HEPA-assisted prep where specified, phased zones, and cure verification before reopening clinical areas, coordinated with facility managers, not improvised on site.",
      },
      {
        question: "Do you coordinate substrate prep before hygienic topcoats?",
        answer:
          "Yes, active moisture or failed substrate must be resolved before hygienic topcoats; we sequence prep and painting under one programme narrative where scopes overlap.",
      },
      {
        question: "What guarantees apply?",
        answer:
          "Manufacturer coating warranties with defined maintenance; workmanship terms are contract-specific and documented without absolute forever promises.",
      },
      {
        question: "Can you paint after hours in trading offices and retail?",
        answer:
          "Yes. Night and weekend programmes are common for occupied commercial assets; we agree odour controls, security access, and reopen criteria before the first shift.",
      },
      {
        question: "Which Gauteng areas do you cover for commercial painting?",
        answer:
          "Sandton, Midrand, Centurion, Pretoria East, East Rand logistics nodes, and South Rand commercial stock, with mobilisation sized to access and security requirements.",
      },
    ],
    relatedServices: [
      { href: "/painting/body-corporate", label: "Body corporate painting" },
      { href: "/painting/interior-painting", label: "Interior painting" },
      { href: "/painting-services", label: "Painting services hub" },
    ],
  },

  "high-volume-commercial-painting": {
    meta: {
      title: "High-Volume Commercial Airless Spray Painting Gauteng | Maverick",
      description:
        "HEA airless spray for Gauteng warehouses and large façades — faster coverage, less overspray, and documented film build.",
      path: "/painting/high-volume-commercial-painting",
    },
    h1: "High-volume commercial airless spray painting",
    eyebrow: "Commercial painting",
    heroLead:
      "For vast warehouses, distribution centres, and multi-building campuses across the East Rand and wider Gauteng, roller-and-brush methods are economically and temporally inefficient. Maverick deploys high-efficiency airless (HEA) spray technology, atomising coatings at high pressure for glass-smooth, uniform film build while covering 1,000–2,000 m² per hour on suitable substrates, without sacrificing preparation discipline or independent QA.",
    breadcrumbs: [
      { label: "Services", href: "/services" },
      { label: "Painting services", href: "/painting-services" },
      { label: "High-volume commercial painting", href: "/painting/high-volume-commercial-painting" },
    ],
    schemaServiceName: "High-volume commercial painting",
    schemaServiceDescription: "Large-scale commercial exterior and interior painting with QA documentation in Gauteng.",
    sections: [
      {
        title: "Why airless spray wins at commercial scale",
        paragraphs: [
          "Airless sprayers atomise paint into micro-fine particles using high-pressure mechanical pumps, often thousands of PSI, delivering flawless finishes without roller stippling on vast concrete block, tilt-up panel, and corrugated cladding fields.",
          "Operational advantages include 4–10× faster application versus traditional methods, deep penetration into pores and imperfections for superior adhesion, and HEA low-pressure tips that cut overspray by approximately 55% while maintaining consistent wet-film thickness.",
        ],
      },
      {
        title: "Programme & phasing across portfolios",
        paragraphs: [
          "Multi-building schedules align cash flow, tenant notices, and security badges across estates and business parks, crews do not wait at gates or overlap unsafe zones because access was treated as programme design, not an afterthought.",
        ],
      },
      {
        title: "Surface preparation at scale",
        paragraphs: [
          "Abrasive prep, crack repairs, and primer compatibility advance zone by zone. Topcoats never chase hidden defects because an entire elevation was rushed for a marketing photo, preparation is logged before spray guns open.",
        ],
      },
      {
        title: "QA, colour control & independent verification",
        paragraphs: [
          "Film logs, weather notes, and photo registers build portfolio evidence. Controlled batching, labelled kits per block face, and natural-light sprayouts catch colour drift early. Third-party QA can witness thickness and holidays where FM governance demands independent files.",
        ],
      },
      {
        title: "East Rand logistics & industrial nodes",
        paragraphs: [
          "High-volume programmes commonly mobilise to Isando, Spartan, Kempton Park, Germiston, and Midrand logistics corridors, where programme duration directly affects tenant revenue and landlord handover dates.",
        ],
      },
    ],
    caseAngles: [
      {
        title: "East Rand distribution hub",
        summary:
          "HEA airless spray covered 12,000 m² of tilt-up panels in nine days versus a twenty-one-day roller programme, night shifts protected live loading bays with documented film build.",
      },
      {
        title: "Business park rollout",
        summary:
          "Twelve buildings repainted in four phases with shared colour control, security passes, and third-party QA on critical elevations.",
      },
      {
        title: "Mixed-use precinct",
        summary:
          "Retail podiums and office towers sequenced under one safety file index with MEWP and rope hybrid access on tower faces.",
      },
    ],
    faqs: [
      {
        question: "What is HEA airless spray?",
        answer:
          "High Efficiency Airless technology uses optimised tips and lower pressure to reduce overspray while maintaining uniform film build, ideal for large commercial and warehouse interiors and exteriors.",
      },
      {
        question: "How fast can you cover a warehouse?",
        answer:
          "Coverage depends on substrate, access, and system type; suitable fields often achieve 1,000–2,000 m² per hour. We publish realistic programmes after site measurement, not brochure speeds.",
      },
      {
        question: "Do you still hand-cut details?",
        answer:
          "Yes, spray handles field areas; brushes and rollers handle corners, penetrations, and areas where overspray risk demands masking discipline.",
      },
      {
        question: "What size projects do you take?",
        answer:
          "From multi-unit estates to single large warehouses, mobilisation scales with scope, access, and QA requirements.",
      },
      {
        question: "Do you tender competitively?",
        answer:
          "Yes, itemised BOQ responses where tender documents require them, with preparation and access called out explicitly.",
      },
      {
        question: "Can airless spray be used on stucco or textured walls?",
        answer:
          "Often on suitable substrates after mock-up approval; high-build textured systems may require trowel or specialised application, assessed per specification.",
      },
      {
        question: "Do you paint live warehouses without full shutdown?",
        answer:
          "Yes, with phased bays, night shifts, and containment agreed with facility managers so loading operations continue where the programme allows.",
      },
      {
        question: "How do you control overspray near parked vehicles and neighbours?",
        answer:
          "HEA tips, screening, wind holds, and exclusion zones are written into method statements; we stop spray when conditions breach agreed limits.",
      },
    ],
    relatedServices: [
      { href: "/painting/body-corporate", label: "Body corporate painting" },
      { href: "/painting/industrial", label: "Industrial painting" },
      { href: "/painting-services", label: "Painting services hub" },
    ],
  },

  "interior-painting": {
    meta: {
      title: "Interior Painting Contractors Gauteng | Dustless & Low-VOC",
      description:
        "Interior painting for Gauteng homes and offices — HEPA dustless prep, low-VOC acrylics, ceilings, joinery, and clean occupied-site handover.",
      path: "/painting/interior-painting",
    },
    h1: "Professional interior painting services",
    eyebrow: "Commercial painting",
    heroLead:
      "Interior painting shifts from aesthetics to environmental safety and surface perfection: premium ultra-low or zero-VOC acrylics allow occupation without toxic off-gassing, while meticulous skim, sand, and prime sequences ensure high-end lighting reveals smooth, uniform finishes, not roller holidays and dust nibs.",
    breadcrumbs: [
      { label: "Services", href: "/services" },
      { label: "Painting services", href: "/painting-services" },
      { label: "Interior painting", href: "/painting/interior-painting" },
    ],
    schemaServiceName: "Interior painting services",
    schemaServiceDescription: "Residential and commercial interior painting with dustless preparation in Gauteng.",
    sections: [
      {
        title: "Dustless preparation & occupied-building discipline",
        paragraphs: [
          "HEPA-assisted sanding, taped protection, and negative-air tactics keep occupied homes and offices livable while prep reaches the standard premium coatings actually need, dust is the silent warranty killer on interior work.",
        ],
      },
      {
        title: "Zero- and low-VOC interior systems",
        paragraphs: [
          "Ultra-low or zero-VOC acrylics with documented recoat windows suit asthma-sensitive homes, schools, and hotel wings where closing a floor is not an option mid-week.",
          "Ventilation plans align with cure guidance so families and tenants re-enter spaces only when datasheets, not optimism, support it.",
        ],
      },
      {
        title: "Specialist ceilings, joinery & feature finishes",
        paragraphs: [
          "Ceilings, joinery, and feature walls receive substrate-specific primers and sanding sequences so sheens read intentional under real light, including kitchen cabinet de-grease, primer, and 2K respray with hardware logged for reinstallation.",
        ],
      },
      {
        title: "Phasing, cleanliness & handover",
        paragraphs: [
          "Room-by-room phasing includes daily vacuum-and-wipe routines, furniture protection, and sign-off walkthroughs. Handover documents cure times, cleaning products to avoid, and touch-up windows so expectations stay honest.",
        ],
      },
    ],
    caseAngles: [
      {
        title: "Full home repaint",
        summary:
          "Room sequencing kept the family in occupation with daily clean-down and zero-VOC stacks documented at handover.",
      },
      {
        title: "Kitchen respray",
        summary:
          "Cabinet de-grease, primer, and 2K finish with hardware logged for reinstallation, completed without removing the kitchen from service longer than agreed.",
      },
      {
        title: "Office fit-out",
        summary:
          "Weekend-only programme delivered handover before Monday trading with film-build notes for facilities management.",
      },
    ],
    faqs: [
      {
        question: "How long until we can sleep in painted rooms?",
        answer:
          "Product- and ventilation-specific; we issue written cure and ventilation guidance at handover, not verbal guesses.",
      },
      {
        question: "Do you move furniture?",
        answer:
          "Light furniture shifting with protection is included where scoped; heavy or fragile items are discussed before mobilisation.",
      },
      {
        question: "Do you repair walls before painting?",
        answer:
          "Yes, skim, fill, and sand sequences are part of interior quality; we flag structural cracks that need remedial scopes before decorative coats.",
      },
      {
        question: "Can you match existing colours?",
        answer:
          "Yes via controlled sampling; batch records minimise drift across multi-room programmes.",
      },
      {
        question: "Do you paint commercial interiors?",
        answer:
          "Yes, see our commercial painting scope for occupied healthcare and office programmes with stricter containment requirements.",
      },
      {
        question: "Do you paint ceilings?",
        answer:
          "Yes, with substrate-specific primers and sanding so sheens read uniform under real light.",
      },
      {
        question: "What sheen do you recommend indoors?",
        answer:
          "Depends on traffic and washability; we specify from room use rather than defaulting to one finish.",
      },
      {
        question: "How do you control dust during prep?",
        answer:
          "HEPA-assisted sanding, taped protection, and daily clean-down keep occupied spaces livable while prep runs.",
      },
    ],
    relatedServices: [
      { href: "/painting/commercial-painting", label: "Commercial painting" },
      { href: "/solutions/for-homeowners", label: "Homeowner solutions" },
      { href: "/painting-services", label: "Painting services hub" },
    ],
  },

  "internal-walls": {
    meta: {
      title: "Internal Wall Painting & Finishes Gauteng | Maverick",
      description:
        "Internal wall painting for Gauteng homes and offices — skim repairs, feature finishes, low-VOC coatings, and occupied-site programmes.",
      path: "/painting/internal-walls",
    },
    h1: "Internal wall preparation, painting, and feature finishes",
    eyebrow: "Commercial painting",
    heroLead:
      "Internal walls are judged under close light, furniture edges, and daily touch. Maverick treats them as a surface-preparation discipline: crack mapping, skim repairs, stain blocking, low-VOC coating choices, and room-by-room protection so homes, offices, and retail spaces stay clean while the finish is upgraded.",
    breadcrumbs: [
      { label: "Services", href: "/services" },
      { label: "Painting services", href: "/painting-services" },
      { label: "Internal walls", href: "/painting/internal-walls" },
    ],
    schemaServiceName: "Internal wall painting and finishes",
    schemaServiceDescription:
      "Interior wall preparation, repairs, painting, and decorative feature finishes for Gauteng residential and commercial interiors.",
    sections: [
      {
        title: "Wall condition and defect mapping",
        paragraphs: [
          "Hairline cracks, settlement marks, picture-hook damage, damp staining, and old patch lines are logged before coating. Repair method follows the defect rather than burying every wall under the same filler.",
        ],
      },
      {
        title: "Skim, sand, prime, and paint sequences",
        paragraphs: [
          "Smooth internal walls need controlled skim thickness, dust-managed sanding, stain blockers where required, and primers matched to the final coating. Skipping steps shows up immediately under downlights.",
        ],
      },
      {
        title: "Low-VOC and occupied-space controls",
        paragraphs: [
          "Homes, schools, healthcare suites, and offices benefit from low-odour systems, daily clean-downs, and clear re-entry guidance. Protection, ventilation, and phasing are part of the scope.",
        ],
      },
      {
        title: "Feature walls and decorative systems",
        paragraphs: [
          "Accent walls, cementitious finishes, textured coatings, and branded colour panels receive sample approval and edge detailing so the feature works with joinery, ceilings, and floor finishes.",
        ],
      },
    ],
    caseAngles: [
      {
        title: "Occupied office repaint",
        summary:
          "Weekend phasing, low-odour paint, and daily clean-down returned meeting rooms to use before Monday trade.",
      },
      {
        title: "Residential feature wall",
        summary:
          "Sample-approved mineral finish tied the entrance wall into the new Cemcrete floor palette.",
      },
      {
        title: "Retail white-box handover",
        summary:
          "Skim repairs, primer, and high-scrub coatings produced a tenant-ready internal shell under tight access rules.",
      },
    ],
    faqs: [
      {
        question: "Is this different from interior painting?",
        answer:
          "Interior painting covers broader rooms, ceilings, and joinery. Internal walls focuses specifically on wall preparation, repairs, coatings, and feature finishes.",
      },
      {
        question: "Do you repair cracks before painting?",
        answer:
          "Yes. Cosmetic cracks are filled and reinforced where appropriate; structural or damp-related cracks are flagged before decorative coats proceed.",
      },
      {
        question: "Can you work while we occupy the building?",
        answer:
          "Often yes, with phased rooms, protection, low-odour coatings, and agreed access windows.",
      },
      {
        question: "Do you do feature walls?",
        answer:
          "Yes, including accent colours, textured finishes, cementitious looks, and coating systems that need sample approval.",
      },
      {
        question: "What paint is best for internal walls?",
        answer:
          "It depends on traffic, washability, light, and sensitivity to odour. We specify from those requirements rather than defaulting to one sheen.",
      },
      {
        question: "Do you paint retail and office corridors?",
        answer:
          "Yes, with after-hours or phased access windows and high-scrub coatings where traffic demands.",
      },
      {
        question: "Can you match brand colours?",
        answer:
          "Yes via controlled sampling and batch records so accent walls stay consistent across a programme.",
      },
      {
        question: "Do you remove old wallpaper or texture?",
        answer:
          "Where scoped, we strip or skim back to a sound substrate before primer and finish coats.",
      },
    ],
    relatedServices: [
      { href: "/painting/interior-painting", label: "Interior painting" },
      { href: "/painting/epoxy-floors", label: "Epoxy flooring" },
      { href: "/painting/commercial-painting", label: "Commercial painting" },
      { href: "/painting-services", label: "Painting services hub" },
    ],
  },

  "external-walls": {
    meta: {
      title: "External Wall Painting & Coatings Gauteng | Maverick",
      description:
        "External wall painting for Gauteng homes and estates — crack prep, elastomeric coatings, anti-carbonation finishes, and façade programmes.",
      path: "/painting/external-walls",
    },
    h1: "External wall painting and protective facade coatings",
    eyebrow: "Commercial painting",
    heroLead:
      "External walls carry UV, rain, thermal movement, salts, and every shortcut in past maintenance cycles. Maverick prepares and coats exterior walls with crack treatment, moisture checks, primer discipline, and access planning so the finish protects the building envelope instead of hiding the next failure.",
    breadcrumbs: [
      { label: "Services", href: "/services" },
      { label: "Painting services", href: "/painting-services" },
      { label: "External walls", href: "/painting/external-walls" },
    ],
    schemaServiceName: "External wall painting and protective coatings",
    schemaServiceDescription:
      "Exterior wall painting, crack preparation, elastomeric coatings, and facade maintenance for Gauteng properties.",
    sections: [
      {
        title: "Moisture, cracks, and substrate preparation",
        paragraphs: [
          "Peeling paint, hairline cracking, salts, algae, and hollow plaster are investigated before coating. Exterior paint cannot compensate for active leaks, bad caps, or friable plaster.",
        ],
      },
      {
        title: "Primer and topcoat selection",
        paragraphs: [
          "External wall systems range from breathable acrylics to elastomeric crack-bridging coats and anti-carbonation finishes. The right stack depends on exposure, plaster condition, and movement risk.",
        ],
      },
      {
        title: "Access and protection",
        paragraphs: [
          "Homes, estates, and commercial facades need safe access, window protection, overspray controls, and weather holds. We match scaffold, MEWP, or rope access to the elevation instead of forcing one method everywhere.",
        ],
      },
      {
        title: "Boundary walls, facades, and maintenance cycles",
        paragraphs: [
          "Boundary walls fail faster where irrigation, soil contact, and cap cracks introduce moisture. We separate those details from broad facade painting so maintenance intervals are realistic.",
        ],
      },
    ],
    caseAngles: [
      {
        title: "Sectional-title facade repaint",
        summary:
          "Crack repairs and exterior coating prep were sequenced before final colour handover.",
      },
      {
        title: "Boundary wall renewal",
        summary:
          "Rising damp marks and cap cracks were addressed before a breathable exterior wall system was applied.",
      },
      {
        title: "Commercial elevation",
        summary:
          "MEWP access, pedestrian protection, and weather holds kept the street-facing wall programme controlled.",
      },
    ],
    faqs: [
      {
        question: "Do you paint outside walls?",
        answer:
          "Yes, including homes, estates, boundary walls, commercial facades, and sectional-title elevations.",
      },
      {
        question: "Can paint fix exterior cracks?",
        answer:
          "Paint can bridge minor hairline movement only when the correct elastomeric system is specified. Structural or water-related cracks need repair first.",
      },
      {
        question: "Do you prep walls before painting when moisture is present?",
        answer:
          "Where water ingress is present, we diagnose and coordinate substrate prep with other trades before final coatings.",
      },
      {
        question: "How long do exterior wall coatings last?",
        answer:
          "Life depends on substrate condition, sun exposure, moisture, and maintenance. We provide product-specific maintenance guidance at handover.",
      },
      {
        question: "Do you handle high walls?",
        answer:
          "Yes. We plan scaffold, MEWP, or rope access depending on height, anchors, safety, and site disruption.",
      },
      {
        question: "What is anti-carbonation paint?",
        answer:
          "Coatings that resist CO₂ ingress to protect concrete reinforcing; specified where engineers or exposure demand it.",
      },
      {
        question: "Do you paint boundary walls?",
        answer:
          "Yes, with attention to caps, soil contact, and irrigation splash that cause faster failure at the base.",
      },
      {
        question: "Can you refresh estate entrances only?",
        answer:
          "Often yes via phased scopes that prioritise street-facing elevations before secondary faces.",
      },
    ],
    relatedServices: [
      { href: "/painting/body-corporate", label: "Body corporate painting" },
      { href: "/painting/stucco-wall-coatings", label: "Stucco & wall coatings" },
      { href: "/access-solutions/rope-access-painting", label: "Rope access painting" },
      { href: "/painting-services", label: "Painting services hub" },
    ],
  },

  "warehouse-painting": {
    meta: {
      title: "Warehouse Painting & Floor Coating Contractors Gauteng | Maverick",
      description:
        "Warehouse painting for Gauteng logistics sites — tilt-up, cladding, light-reflective interiors, HEA airless spray, and coordinated floors.",
      path: "/painting/warehouse-painting",
    },
    h1: "Warehouse painting & industrial interior coatings",
    eyebrow: "Commercial painting",
    heroLead:
      "Warehouses encompass vast internal and external envelopes, porous concrete tilt-up panels, blockwork, and corrugated iron cladding. Exterior work protects against UV degradation and carbonation; interior programmes often target increased light reflectance (luminance) to reduce lighting costs and improve worker safety. Maverick deploys high-build acrylics and direct-to-metal (DTM) coatings via HEA airless spray where scale demands throughput, coordinated with resin floors and line marking under one QA narrative.",
    breadcrumbs: [
      { label: "Services", href: "/services" },
      { label: "Painting services", href: "/painting-services" },
      { label: "Warehouse painting", href: "/painting/warehouse-painting" },
    ],
    schemaServiceName: "Warehouse painting and floor coatings",
    schemaServiceDescription: "Industrial warehouse interior painting and resin floor coordination in Gauteng.",
    sections: [
      {
        title: "Walls, steel & exterior envelope",
        paragraphs: [
          "Interior steel and masonry receive prep grades matched to exposure, zinc-rich or epoxy tie coats precede topcoats when chloride or corrosive atmospheres demand documented film build on trusses and tilt-up panels.",
          "Exterior corrugated and IBR cladding programmes include rust treatment and UV-stable systems sequenced with access plans suited to live logistics yards.",
        ],
      },
      {
        title: "Light reflectance & operational economics",
        paragraphs: [
          "High-reflectance interior coatings can reduce artificial lighting demand in deep bays, specified where facility managers target energy and safety outcomes, not only colour refresh.",
        ],
      },
      {
        title: "Floor, line marking & resin coordination",
        paragraphs: [
          "Resin floors, traffic coatings, and demarcation share QA files when we partner specialised flooring crews so wall systems and floor systems age together under one handover pack.",
        ],
      },
      {
        title: "Live operations & East Rand mobilisation",
        paragraphs: [
          "Night and weekend shifts protect weekday throughput across Isando, Spartan, Kempton Park, and Midrand corridors. Cure holds stay visible on programme boards, no forklift traffic until datasheets permit it.",
        ],
      },
    ],
    caseAngles: [
      {
        title: "Fulfilment centre",
        summary:
          "Zone painting and HEA spray kept half the grid operational; light-reflective interior topcoat specified for deep storage aisles.",
      },
      {
        title: "Cold storage edge",
        summary:
          "Walls and doors coated during a planned shutdown window with low-temperature-compatible stacks where required.",
      },
      {
        title: "Distribution hub",
        summary:
          "Line marking refreshed after epoxy field cure with thickness maps filed for landlord handover.",
      },
    ],
    faqs: [
      {
        question: "Do you install epoxy floors?",
        answer:
          "Yes via our epoxy flooring scope or a coordinated install with shared QA documentation.",
      },
      {
        question: "Can forklifts run immediately after painting?",
        answer:
          "Only after manufacturer cure times for the specific system, never shortcutted on live logistics floors.",
      },
      {
        question: "Do you use airless spray in warehouses?",
        answer:
          "Yes on suitable large fields, see our high-volume commercial painting scope for HEA programme detail.",
      },
      {
        question: "Can you improve interior brightness?",
        answer:
          "Yes, high-reflectance coatings can be specified where light levels and energy targets justify the stack change.",
      },
      {
        question: "What areas do you serve?",
        answer:
          "Gauteng logistics and industrial corridors with mobilisation to adjacent provinces on major tenders.",
      },
      {
        question: "Do you paint exterior warehouse cladding?",
        answer:
          "Yes, including corrugated IBR with rust treatment and UV-stable topcoats sequenced to yard access plans.",
      },
      {
        question: "Can painting run alongside live receiving?",
        answer:
          "Often via night/weekend shifts and lane rotation; full closure is scoped only where safety demands it.",
      },
      {
        question: "Do you coordinate line marking after wall paint?",
        answer:
          "Yes, demarcation follows cure on floors and walls under one QA narrative where programmes combine.",
      },
    ],
    relatedServices: [
      { href: "/painting/epoxy-floors", label: "Epoxy flooring" },
      { href: "/painting/industrial", label: "Industrial painting" },
      { href: "/painting-services", label: "Painting services hub" },
    ],
  },

  "parking-garage-painting": {
    meta: {
      title: "Parking Garage Painting Contractors Gauteng | Maverick",
      description:
        "Parking garage painting in Gauteng: light-reflective walls, hot-tire deck coatings, SANS line marking, and phased programmes for occupied assets.",
      path: "/painting/parking-garage-painting",
    },
    h1: "Parking garage & basement painting",
    eyebrow: "Commercial painting",
    heroLead:
      "Subterranean and multi-level parking structures endure relentless mechanical stress, corrosive automotive fluids, and carbon monoxide exhaust staining. Maverick applies high-visibility, light-reflective coatings to enhance driver safety and reduce lighting load, while deck films resist hot-tire pickup, abrasive wear, and petrochemical spills, with substrate prep sequenced before coatings where trustees approve the programme.",
    breadcrumbs: [
      { label: "Services", href: "/services" },
      { label: "Painting services", href: "/painting-services" },
      { label: "Parking garage painting", href: "/painting/parking-garage-painting" },
    ],
    schemaServiceName: "Parking garage painting",
    schemaServiceDescription: "Basement and parking structure painting and protective deck coatings in Gauteng.",
    sections: [
      {
        title: "Substrate prep before deck & wall coatings",
        paragraphs: [
          "Deck edges with rust bleed, hollow plaster, or failed old coatings are scoped for prep before topcoats; painting cannot mask active delamination in parking environments.",
          "We sequence expansion joint and concrete prep with coating phases so movement interfaces stay continuous through the garage stack.",
        ],
      },
      {
        title: "Light-reflective walls & anti-carbonation stacks",
        paragraphs: [
          "Basement walls, columns, and soffits receive breathable anti-carbonation acrylics or specialised epoxies that protect reinforcing steel from exhaust fumes while improving visibility in poorly lit decks.",
        ],
      },
      {
        title: "Traffic-rated deck systems",
        paragraphs: [
          "Highly cross-linked polyurethanes resist hot-tire pickup, abrasive wear, and petrochemical spills, specified per level exposure: public pay grades, plant decks, and open ramps do not share one generic datasheet.",
        ],
      },
      {
        title: "Phasing, ventilation & line marking close-out",
        paragraphs: [
          "Bay rotation, forced ventilation, and clear fire routes stay in traffic plans reviewed with trustees. Demarcation and anti-slip zones return after deck cure so garages reopen legible, not freshly grey but unreadable at night.",
        ],
      },
    ],
    caseAngles: [
      {
        title: "Sectional-title basement",
        summary:
          "Half-grid phasing matched trustee cash flow over three quarters; light-reflective wall stack reduced complaints about dark parking levels.",
      },
      {
        title: "Office park garage",
        summary:
          "Line marking and walls completed between Friday close and Monday open with hot-tire-resistant deck film on pay-grade levels.",
      },
      {
        title: "Retail podium parking",
        summary:
          "Substrate prep at expansion joints preceded deck coating renewal; CO exhaust staining addressed with specified wall preparation.",
      },
    ],
    faqs: [
      {
        question: "Do you repair concrete before painting parking decks?",
        answer:
          "Yes, concrete defects, joints, and active leaks are scoped and sequenced before deck and wall coatings.",
      },
      {
        question: "Can cars park during works?",
        answer:
          "Typically partial occupancy with rotated bays and signed traffic plans, full closure is scoped only where safety demands it.",
      },
      {
        question: "What is hot-tire pickup?",
        answer:
          "When warm tyre tread bonds to insufficiently cured or wrong-spec deck coatings; we specify systems rated for the traffic class and enforce cure holds.",
      },
      {
        question: "Do you improve basement lighting without electrical upgrades?",
        answer:
          "High-reflectance coatings can improve perceived brightness; we document realistic expectations alongside electrical options.",
      },
      {
        question: "Do you handle line marking in the same programme?",
        answer:
          "Yes, see our road and yard line marking scope for SANS-aligned layouts and traffic-rated materials.",
      },
      {
        question: "What deck coatings suit public parking levels?",
        answer:
          "Hot-tire-resistant polyurethanes rated for the traffic class, with cure holds published before bays reopen.",
      },
      {
        question: "Do you work in sectional-title basements?",
        answer:
          "Yes, with trustee phasing, cash-flow splits, and resident traffic plans reviewed before mobilisation.",
      },
      {
        question: "How do you manage fumes in enclosed decks?",
        answer:
          "Ventilation plans, product selection, and bay rotation are written into method statements before coating starts.",
      },
    ],
    relatedServices: [
      { href: "/painting/epoxy-floors", label: "Epoxy flooring" },
      { href: "/painting/road-marking", label: "Road & line marking" },
      { href: "/painting/body-corporate", label: "Body corporate painting" },
      { href: "/painting-services", label: "Painting services hub" },
    ],
  },

  "road-marking": {
    meta: {
      title: "Road & Yard Line Marking Contractors Gauteng | Maverick",
      description:
        "SANS line marking for Gauteng yards, car parks, and estates — acrylics, MMA cold plastic, retro-reflective beads, and safety zones.",
      path: "/painting/road-marking",
    },
    h1: "Road, yard & car park line marking",
    eyebrow: "Commercial painting",
    heroLead:
      "Efficient traffic flow, logistical organisation, and pedestrian safety in commercial parking lots, warehouse distribution yards, and industrial zones depend on precise, highly visible line marking. Maverick executes demarcations compliant with South African National Standards (SANS), including disabled accessible bays, pedestrian walkways, and emergency fire lanes, using road-grade acrylics or ultra-durable MMA cold plastic with retro-reflective drop-on glass beads for night-time visibility.",
    breadcrumbs: [
      { label: "Services", href: "/services" },
      { label: "Painting services", href: "/painting-services" },
      { label: "Road marking", href: "/painting/road-marking" },
    ],
    schemaServiceName: "Road and yard line marking",
    schemaServiceDescription: "Commercial car park and industrial yard line marking services in Gauteng.",
    sections: [
      {
        title: "Surface preparation & bond integrity",
        paragraphs: [
          "Oils, dust, and friable old lines are removed mechanically so traffic paint bonds to sound asphalt or concrete, skipping prep is how new stripes lift under steering scrub within weeks.",
        ],
      },
      {
        title: "MMA cold plastic & traffic-rated acrylics",
        paragraphs: [
          "High-performance marking uses road-grade solvent acrylics or rapid-curing MMA cold plastic in high-traffic intersection zones. MMA markings bond chemically with asphalt or concrete, offering roughly 6–8× the durability of standard road paint.",
          "Retro-reflective drop-on glass beads are integrated where 24-hour industrial operations and basement decks demand night-time and low-light visibility.",
        ],
      },
      {
        title: "SANS layouts & compliance documentation",
        paragraphs: [
          "Layouts follow client CAD, SANS conventions, or insurer diagrams, disabled bays, pedestrian walkways, fire lanes, directional arrows, loading zone hatching, and OHSA machinery exclusion zones included.",
          "As-built photos and application logs prove line widths and legend placement if disputes arise with insurers or trustees.",
        ],
      },
      {
        title: "Dry-time traffic management",
        paragraphs: [
          "Lane reopening times are published before mobilisation, marshals and boom protocols align with guardhouse rules so traffic does not return before films survive turning buses and HGV scrub.",
        ],
      },
    ],
    caseAngles: [
      {
        title: "Distribution yard",
        summary:
          "HGV routes, loading bays, and 5S walkways remarked with MMA in intersection zones during a 48-hour logistics pause.",
      },
      {
        title: "Office park basement",
        summary:
          "EV bays and disabled bays stencilled to updated SANS conventions with retro-reflective beads on ramp lanes.",
      },
      {
        title: "Estate roads",
        summary:
          "Speed-calming markings and fire lane legends refreshed before rainy-season handover with documented dry times.",
      },
    ],
    faqs: [
      {
        question: "How soon can traffic resume after line marking?",
        answer:
          "Product-specific dry times, MMA often allows faster return than standard acrylic; we publish hold periods before mobilisation.",
      },
      {
        question: "Do you remark warehouses and factories?",
        answer:
          "Yes, including 5S zones, safety walkways, forklift routes, and loading bay hatching.",
      },
      {
        question: "What is MMA cold plastic?",
        answer:
          "Methyl methacrylate markings cure rapidly and bond chemically to the substrate, specified where tyre scrub and chemical exposure destroy conventional paint quickly.",
      },
      {
        question: "Are disabled bays marked to SANS?",
        answer:
          "Yes, dimensions and colour coding follow SANS conventions unless client or insurer diagrams specify otherwise in writing.",
      },
      {
        question: "Do you supply retro-reflective markings?",
        answer:
          "Yes, glass bead drop-on is integrated where night-time and low-light visibility are specified.",
      },
      {
        question: "Can marking follow a parking garage repaint?",
        answer:
          "Yes, line marking is sequenced after deck cure as part of integrated parking structure programmes.",
      },
      {
        question: "Do you mark EV bays and loading hatch zones?",
        answer:
          "Yes. We layout EV, disabled, fire lane, and loading hatch markings from client drawings or SANS defaults, then stencil and bead as specified.",
      },
      {
        question: "How long do yard markings typically last?",
        answer:
          "Depends on tyre scrub, chemicals, and product choice — MMA lasts longer under heavy forklift traffic than standard acrylic. We recommend a maintenance cycle after survey.",
      },
    ],
    relatedServices: [
      { href: "/painting/warehouse-painting", label: "Warehouse painting" },
      { href: "/painting/parking-garage-painting", label: "Parking garage painting" },
      { href: "/painting-services", label: "Painting services hub" },
    ],
  },
};
