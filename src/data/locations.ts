export type ServiceLocation = {
  slug: string;
  name: string;
  region: "central" | "east-rand" | "west-rand" | "south-rand";
  metaTitle: string;
  metaDescription: string;
  landmarks: string[];
  regionalNarrative: string;
  primaryServiceLinks: { href: string; label: string }[];
};

const links = {
  bodyCorporate: { href: "/painting/body-corporate", label: "Body corporate painting" },
  industrial: { href: "/painting/industrial", label: "Industrial painting" },
  warehouse: { href: "/painting/warehouse-painting", label: "Warehouse painting" },
  epoxy: { href: "/painting/epoxy-floors", label: "Epoxy flooring" },
  interior: { href: "/painting/interior-painting", label: "Interior painting" },
  exterior: { href: "/painting/external-walls", label: "Exterior painting" },
  roof: { href: "/painting/roof-painting", label: "Roof painting" },
  rope: { href: "/access-solutions/rope-access-painting", label: "Rope access painting" },
  stucco: { href: "/painting/stucco-wall-coatings", label: "Stucco wall coatings" },
  commercial: { href: "/painting/commercial-painting", label: "Commercial painting" },
  roadMarking: { href: "/painting/road-marking", label: "Line marking" },
};

export const serviceLocations: ServiceLocation[] = [
  {
    slug: "midrand",
    name: "Midrand",
    region: "central",
    metaTitle: "Midrand Painting Contractors | Commercial",
    metaDescription:
      "Midrand painting — commercial, warehouse, and body corporate work at Waterfall City, Kyalami, and Mall of Africa. Owner-supervised crews and clear quotes.",
    landmarks: [
      "Waterfall City",
      "Mall of Africa",
      "Kyalami Business Park",
      "Grand Central Airport precinct",
      "Halfway House",
    ],
    regionalNarrative:
      "Midrand sits on the N1 between Johannesburg and Pretoria, so a single suburb can hold a logistics warehouse, a sectional-title block, and a glass-fronted office park within a few kilometres. Waterfall City, Kyalami Business Park, Halfway House, and the Mall of Africa corridor attract facility managers who need commercial interior painting without shutting trading floors, and developers who need exterior coatings handed over with documentation. Trustees in newer sectional-title growth along Midrand Drive expect phased scaffolding, colour boards, and AGM-ready scopes — not lump-sum guesses.\n\nBuilding stock here is mostly post-1990 masonry, steel portal warehouses, and plastered residential complexes with timber or tile roofs. We survey substrates before quoting: chalking acrylic on sun-facing walls, oily stains in plant rooms, and fork-traffic wear in distribution floors each get a named preparation and coating line. Commercial painting programmes often run after hours or in wings so staff keep desks. Warehouse and tilt-up exteriors use airless spray with bay phasing; epoxy floors are timed around racking moves the FM schedules.\n\nBody corporate clients receive measured elevations, trustee-friendly programme narratives, and optional third-party QA hold points when the board appoints an inspector. Homeowners on older freehold stands near Grand Central or Kyalami book exterior and roof packages in drier months; we stack interior work in the same contract when access is already on site.\n\nWhatsApp the stand number or complex name, a few photos, and who approves spend. We confirm a survey slot — usually within a few business days once security inductions are clear — and return a written quote you can forward without us re-explaining the scope on a follow-up call. Mixed N1-corridor portfolios sometimes include showroom fronts and sectional-title blocks on the same contract; we separate line items per erf so levies and landlord capex stay auditable. When Mall of Africa–adjacent offices need weekend interior phases, we book lift and basement access in writing before drums are ordered.",
    primaryServiceLinks: [links.commercial, links.bodyCorporate, links.warehouse],
  },
  {
    slug: "sandton",
    name: "Sandton",
    region: "central",
    metaTitle: "Sandton Painting Contractors | High-Rise",
    metaDescription:
      "Body corporate and commercial painting in Sandton — Sandton City, Leonardo, Alice Lane. Rope access, phased towers, trustee documentation.",
    landmarks: [
      "Sandton City",
      "The Leonardo",
      "Alice Lane Precinct",
      "Sandton Central",
      "Maude Street corridor",
      "Rivonia Road",
    ],
    regionalNarrative:
      "Sandton concentrates high-rise sectional-title towers, premium office façades, and older walk-up stock within walking distance of Sandton City, the Leonardo, and the Alice Lane precinct. Trustees and managing agents face pressure from insurers and owners to keep elevations, podiums, and parking structures presentable without choking tenant parking or breaching municipal by-laws on street scaffold. Facility managers in commercial towers need lobbies, amenity floors, and touch-up programmes that respect after-hours access cards and contractor vetting.\n\nFaçade stock is largely painted plaster, curtain wall interfaces, and steel balcony balustrades that fail at corners first. We programme rope access or mast systems where pavement scaffold would block Maude Street or Rivonia Road deliveries — always with rescue plans and induction files the building demands. Body corporate painting includes common passages, basement line repainting where scopes include it, and phased exterior renewals with resident notices. Commercial clients get low-disruption interior systems with low-VOC options and daily containment so trading desks stay operational.\n\nOur quotes name access method, phases, products, and who attends handover with the chairperson or FM. Photographic condition packs support MRRP updates; we do not offer legal advice, but we supply the technical narrative boards expect. Owners in smaller Sandton-adjacent complexes on the ridgeline book the same crews with simpler access — scaffold or mobile elevating work platforms sized to the job.\n\nMessage us on WhatsApp with the building name, managing agent if applicable, and photos of the elevations or areas due for repaint. We will align survey timing with security and lift rules, then issue a scope trustees or FMs can circulate before a single drum is ordered. Leonardo-height and older Benmore-era towers share nothing except altitude — access method and coating stack change floor by floor. We keep resident comms templates short: dates, noise windows, and paint odour mitigation for lobbies still open to the public.",
    primaryServiceLinks: [links.bodyCorporate, links.rope, links.commercial],
  },
  {
    slug: "centurion",
    name: "Centurion",
    region: "central",
    metaTitle: "Centurion Painting | Industrial & Estates",
    metaDescription:
      "Industrial, epoxy floor, and estate painting in Centurion — Highveld Techno Park, Irene, Centurion Mall area. Phased factory and home programmes.",
    landmarks: [
      "Centurion Mall",
      "Highveld Techno Park",
      "Irene Link",
      "Clubview",
      "Rooihuiskraal",
      "Lyttelton",
    ],
    regionalNarrative:
      "Centurion bridges Pretoria and Midrand: Highveld Techno Park and Lyttelton host light industry and workshops, while Clubview, Irene Link, and Rooihuiskraal carry estates and sectional-title complexes with strict HOA or architectural guidelines. Centurion Mall and the N1 nodes add retail and office stock that needs periodic interior refreshes and façade touch-ups. Facility managers here often juggle a factory shutdown window with a separate residential portfolio — we quote each asset on its merits rather than blending incompatible preparation standards.\n\nIndustrial painting covers plant steel, galvanised roof sheets, and blockwork bund walls with corrosion prep matched to the exposure. Epoxy floors in assembly and storage areas are specified for the actual traffic — point loads from stillages matter as much as square metres. Estate and townhouse exteriors get elastomeric or breathable stacks after crack and fungal wash assessment; roof painting follows a walk-through on tiles or sheet. Where estates require mock-ups on boundary walls, we schedule sample panels before full elevations.\n\nHomeowners in Irene and similar nodes book interior painting when schools break or rooms can be cleared sequentially. Trustees receive phased programmes that keep main gates passable and document colours against manufacturer codes.\n\nFor a Centurion quote, send the erf or unit number, asset type, and preferred survey window. Owner-supervised crews mobilise from Gauteng operations; we confirm induction requirements for techno parks and gated estates before the first site visit. N1-facing warehouses and Irene estate homes rarely share paint systems; quotes show preparation grades explicitly so boards do not compare incompatible unit rates. Techno park shutdowns are measured in hours — we align primer windows with your maintenance planner. Parking garage paint in office parks can run beside warehouse floors when seals on quotes match insurer lists.",
    primaryServiceLinks: [links.industrial, links.epoxy, links.exterior],
  },
  {
    slug: "pretoria-east",
    name: "Pretoria East",
    region: "central",
    metaTitle: "Pretoria East Painting | Estates & Roofs",
    metaDescription:
      "Exterior, roof, and body corporate painting in Pretoria East — Menlyn Maine, Woodhill, Faerie Glen, The Grove. UV-resistant systems and HOA docs.",
    landmarks: [
      "Menlyn Maine",
      "Woodhill Estate",
      "The Grove",
      "Faerie Glen",
      "Lynnwood Road",
      "Brooklyn",
    ],
    regionalNarrative:
      "Pretoria East combines Menlyn Maine's commercial nodes, Woodhill and Woodlands-style estates, and established suburbs such as Faerie Glen and Brooklyn where 1990s plaster homes and sectional-title rows bake under harsh Highveld UV. Body corporates along Lynnwood Road corridors maintain multi-storey stucco and painted plaster that chalk and crack along movement joints. HOAs on golf and eco estates require approved palettes, escorted contractors, and quiet-hour rules that we plan into the programme before paint orders.\n\nExterior wall painting starts with substrate reality: previous contractor-grade paint, cement wash, or texture coatings each need different primers. Roof painting is common on tile and Harvey-style stock when insurers flag age; we document compatibility with existing treatments. Body corporate programmes bundle parapets, downpipes, and parking interface walls where trustees want one contractor relationship for the maintenance year. Interior work in offices near Menlyn or home offices in estates uses low-VOC timelines with daily vacuum-down.\n\nBuyers are split between homeowners refreshing before sale, trustees funding AGMs, and small FMs for professional suites. We supply scopes in plain language — areas, systems, phases — plus photos for reserve planning. Independent QA can be written into larger exterior contracts when appointed.\n\nWhatsApp your suburb, scheme name if sectional title, and photos of north- and west-facing elevations. We book a survey around estate gate protocols or body corporate access and return a quote sized to the building, not a generic rate card. Menlyn office cores and Woodhill estate walls both fail at movement joints first — we photograph each elevation so colour schedules attach to real defects, not generic repaint language. Trustee packs include manufacturer codes trustees can paste into reserve spreadsheets without retyping. Driveway boundary walls on estates are measured separately from main elevations when HOAs split approval.",
    primaryServiceLinks: [links.exterior, links.roof, links.bodyCorporate],
  },
  {
    slug: "benoni",
    name: "Benoni",
    region: "east-rand",
    metaTitle: "Benoni Painting Contractors | East Rand",
    metaDescription:
      "Interior, exterior, roof, and body corporate painting in Benoni — Farrarmere, Rynfield, Northmead, Lakefield. Owner-supervised East Rand crews.",
    landmarks: [
      "Farrarmere",
      "Rynfield",
      "Lakefield",
      "Northmead",
      "Eastlands",
      "Benoni CBD",
    ],
    regionalNarrative:
      "Benoni mixes lakeside suburbs, older CBD stock, and Eastlands warehousing within a short drive. Farrarmere, Rynfield, Lakefield, and Northmead carry 1970s–1990s homes and townhouse schemes where exterior paint fails on north walls and garage parapets first. Sectional-title along the Kempton Park border needs phased access through single gates and trustee minutes that match STSMA thinking — we write scopes trustees can paste into AGM packs without editing jargon.\n\nResidential clients want roof painting, exterior renewals, and interior refreshes sized for occupied living: furniture covers, odour-conscious products, and clear daily stop points. Body corporates on multi-storey blocks may need rope or scaffold programmes with resident lift of scaffold dates; we coordinate with managing agents before mobilisation. Light industrial edges near Eastlands share the same East Rand crew standards as larger logistics jobs — measured areas, named primers, no shortcut prep on oily walls.\n\nBuilding types range from face brick with painted bands to full plaster estates. We do not promise to hide untreated cracks with topcoat alone; preparation lines appear explicitly on quotes. WhatsApp photos of flaking areas, rusted lap joints on roofs, or passage walls speed the first conversation.\n\nCall or message with the complex or street address and who signs off. Surveys typically land within a few business days where access is straightforward. Benoni clients often pair exterior and roof work — we sequence gutter and fascia zones so fresh wall colour is not stained by runoff from unfinished roof sections. Multi-storey schemes near the lake benefit from early scaffold lift dates in quotes so managing agents can circulate parking plans before levy notices. Freehold sellers often request quick roof surveys first; we flag tile mortar risks before quoting full exterior packages.",
    primaryServiceLinks: [links.bodyCorporate, links.exterior, links.roof],
  },
  {
    slug: "kempton-park",
    name: "Kempton Park",
    region: "east-rand",
    metaTitle: "Kempton Park Industrial Painting | Warehouse",
    metaDescription:
      "Warehouse painting, epoxy floors, and plant coatings in Kempton Park — Allen Grove, Glen Marais, O.R. Tambo logistics corridor. Phased shutdowns.",
    landmarks: [
      "Allen Grove",
      "Aston Manor",
      "Birch Acres",
      "Glen Marais",
      "O.R. Tambo precinct",
      "Rhodesfield",
    ],
    regionalNarrative:
      "Kempton Park lives on air freight and distribution: Allen Grove, Aston Manor, Birch Acres, and Glen Marais are dense with warehouses, workshops, and cold-chain buildings feeding the O.R. Tambo precinct. Facility managers book painting when lease renewals or audits demand presentable internals, reflective floors, and marked aisles — usually with brutal limits on downtime. Rhodesfield and surrounding residential nodes still call us for home exteriors, but the bulk of our Kempton work is industrial-grade preparation and coatings.\n\nTilt-up and brick warehouses need HEA airless on high walls, with boom or scissor access planned so racking stays partly live where possible. Epoxy floors must cure on schedules tied to forklift shifts; we align pour strips with the FM's lane closures. Plant painting includes structural steel, mezzanine columns, and roof undersheets in smaller workshops. Line marking often follows floor work so SANS-aligned demarcation bonds to the same substrate prep.\n\nResidential pockets in Glen Marais want simpler packages — exterior, roof, garage floors — quoted separately from logistics assets so homeowners are not subsidising industrial access costs. Every quote states induction requirements for airport-adjacent sites where vetting applies.\n\nSend WhatsApp photos of floor wear, rusted portal frames, or peeling warehouse panels plus the unit number in the park. We respond with survey timing and a scope that states shutdown assumptions upfront — if you need three bays live, the programme reflects that. Cold-chain and ambient sheds need different film builds at similar square metres — our surveys note temperature cycling, not just fork traffic. Airport-corridor vetting can add lead time; we state that on the quote cover email, not on the day crews arrive. Allen Grove homeowners requesting interiors get the same owner supervision as warehouse FMs, on different quote lines.",
    primaryServiceLinks: [links.warehouse, links.epoxy, links.industrial],
  },
  {
    slug: "boksburg",
    name: "Boksburg",
    region: "east-rand",
    metaTitle: "Boksburg Industrial Painting | East Rand",
    metaDescription:
      "Factory painting, epoxy floors, and yard line marking in Boksburg — East Rand Mall area, Boksburg North, Jet Park edge. QA-ready industrial scopes.",
    landmarks: [
      "East Rand Mall",
      "Boksburg North",
      "Jet Park",
      "Boksburg CBD",
      "Witfield",
      "Cinda Park",
    ],
    regionalNarrative:
      "Boksburg remains one of the East Rand's heavier industrial anchors, with manufacturing, metal fabrication, and logistics parks stretching from Boksburg North toward Jet Park and Witfield. East Rand Mall and the CBD add retail façades and office blocks that need periodic commercial painting distinct from plant work. Facility managers here are experienced — they ask about DFT checks, product data sheets, and whether crews hold valid site medicals before quote approval.\n\nFactory painting programmes cover production halls, overhead steel, bund walls, and external yard equipment with corrosion control appropriate to chemical or abrasive exposure. Epoxy floors in production and dispatch areas are specified for point loads and chemical spill risk, not catalogue defaults. Warehouse exteriors and yard line marking integrate when FMs want one contractor to close out a financial year maintenance budget. Smaller workshops in Cinda Park get honest scopes: if the roof sheet only needs spot primer and not full replacement painting, we say so on the survey.\n\nResidential callers from townhouse schemes near the mall receive body corporate or homeowner quotes with the same owner supervision — no B-team on smaller jobs. Independent QA hold points can be scheduled on contracts where insurers or principals require them.\n\nWhatsApp the park name, street address, and photos of the worst corrosion or floor delamination. We confirm safety file needs and return a line-item quote FMs can defend in capex meetings without hidden mobilisation fees. Witfield workshops and larger North sites share crews but not mobilisation costs when access dates differ — quotes say which. Yard marking after floor pours is scheduled with curing data so forklifts are not back on wet stripes. Jet Park-linked yards sometimes share one line-marking mobilisation with Boksburg North floor work when FMs coordinate dates.",
    primaryServiceLinks: [links.industrial, links.epoxy, links.roadMarking],
  },
  {
    slug: "germiston",
    name: "Germiston",
    region: "east-rand",
    metaTitle: "Germiston Industrial Painting | Plant",
    metaDescription:
      "Plant painting, warehouse interiors, and epoxy flooring in Germiston — Victoria Lake, Golden Grove, Industria. OHS-aware live-plant phasing.",
    landmarks: [
      "Victoria Lake",
      "Golden Grove",
      "Industria",
      "Germiston CBD",
      "Driehoek",
      "Elsburg",
    ],
    regionalNarrative:
      "Germiston's manufacturing heritage shows in Golden Grove, Industria, Driehoek, and Elsburg — ageing plants beside newer logistics sheds, with Victoria Lake and CBD pockets adding older commercial masonry. Production managers need painting sequenced around live lines, permit-to-work rules, and hot surfaces we identify on walk-through. Treating these sites like domestic repaints is how coatings fail within a year; our scopes separate plant steel, blockwork, and roof sheets with prep matched to each.\n\nIndustrial painting includes masking of sensitive equipment, intumescent touch-ups only where specified on drawings, and high-build systems on structures that see wash-down. Warehouse interiors gain light-reflectance coats that reduce lighting load when FMs request it. Epoxy floors in assembly areas are phased in strips with cure barriers so partial production continues where safety allows. Smaller Germiston workshops and motor-related businesses often need combined floor and wall packages quoted as one mobilisation.\n\nResidential and sectional-title stock near the lake or railway corridors books exterior and roof work with scaffold or access sized to modest heights. Trustees get the same documentation discipline as Sandton — photos, phases, colours — scaled to local budgets.\n\nMessage the plant or property address, contact for induction, and shutdown tolerance. Owner-supervised crews carry site-appropriate PPE files. We aim to return a quote that names live-plant assumptions so there is no argument when the first shift overlaps prep. Victoria Lake fringes and Elsburg plants sit minutes apart but need opposite phasing — domestic noise limits versus permit-to-work hot spots. We tag each quote section residential or industrial so one inbox does not confuse them. Photographic handover folders for plants include batch numbers trustees in mixed-use schemes rarely need but FMs expect. Elsburg residential quotes never inherit industrial prep rates from the same email thread unless sites are named.",
    primaryServiceLinks: [links.industrial, links.epoxy, links.warehouse],
  },
  {
    slug: "isando",
    name: "Isando",
    region: "east-rand",
    metaTitle: "Isando Warehouse Painting | Epoxy Floors",
    metaDescription:
      "Warehouse painting, epoxy floors, rope access, and line marking in Isando — Isando Industrial, Jet Park, Spartan. Aviation-adjacent logistics coatings.",
    landmarks: [
      "Isando Industrial",
      "Jet Park",
      "Spartan",
      "Kempton Park border",
      "Pomona",
      "Bonaero Park",
    ],
    regionalNarrative:
      "Isando and Spartan concentrate distribution, aviation-adjacent logistics, and high-bay warehouses between Jet Park, Pomona, and the Kempton Park border. Ceilings and walls in cold stores and ambient sheds need coatings that handle wash-down and condensation cycling; floors take constant forklift traffic and must stay within reflectance targets for safety audits. Façade painting on older parks may need rope or MEWP access where yard scaffold blocks truck circulation — we plan access with the yard controller before quoting dates.\n\nWarehouse painting uses airless on tall block and tilt-up, with night or weekend phases when FMs cannot free aisles. Epoxy and polyurethane floors are strip-poured around live picking lanes where contracts allow partial occupation. Jet Park-adjacent sites sometimes require contractor vetting similar to airport nodes; we allow time for paperwork in programme schedules. Line marking follows cured floors so demarcation does not lift under pallet jacks.\n\nSmaller units in Bonaero Park and similar estates mix office paint with light industrial floor touch-ups — quoted as separate line items so tenants know what is decorative versus traffic-rated. Residential painting is occasional in fringe suburbs; when booked, it follows the same survey-first rule.\n\nWhatsApp bay numbers, photos of floor failure or rusted portal feet, and your latest audit concern if relevant. We survey, confirm access windows, and issue a quote that states cure times so operations can plan around them. High-bay interiors need boom days booked before racking contractors shift aisles — we confirm MEWP hire in scope, not as a day-two surprise. Pomona fringe homes requesting exterior work are quoted after standard suburb surveys, not warehouse default prep. Forklift axle loads dictate epoxy build — surveys note wheel types, not guesses from plans.",
    primaryServiceLinks: [links.warehouse, links.epoxy, links.rope],
  },
  {
    slug: "alberton",
    name: "Alberton",
    region: "south-rand",
    metaTitle: "Alberton Body Corporate Painting | South Rand",
    metaDescription:
      "Sectional-title and estate painting in Alberton — Meyersdal, Brackenhurst, Randhart. Stucco, exteriors, STSMA-aware trustee scopes.",
    landmarks: [
      "Meyersdal Eco Estate",
      "Brackenhurst",
      "Randhart",
      "New Redruth",
      "Alberton CBD",
      "Verwoerdpark",
    ],
    regionalNarrative:
      "Alberton folds Meyersdal's premium eco estate edges, Brackenhurst and Randhart family suburbs, and older sectional-title near New Redruth and the CBD into one South Rand maintenance market. Trustees juggle rising insurance scrutiny with reserve funds that must stretch across roof, exterior, and parking aesthetics. Homeowners on freehold stands want the same finish quality without AGM politics — clear quotes, named products, and crews who respect domestic security.\n\nBody corporate painting programmes phase towers and walk-ups with scaffold or rope where heights demand it. Stucco and textured bands appear on many complexes; we match texture rebuild and elastomeric topcoats to existing architecture so patches do not telegraph. Exterior wall painting on plaster schemes includes parapet and coping attention — insurers often photograph these first. Meyersdal Eco Estate work requires induction, low-VOC preferences where specified, and mock-ups on visible boundaries before bulk application.\n\nRandhart and Brackenhurst homeowners book exterior, roof, and interior packages around school holidays or tenant changeovers. We document colours and maintenance expectations for resale or rental handovers. Managing agents receive scopes they can forward without us attending every trustee call — though we will join when technical questions need answers.\n\nStart on WhatsApp with scheme name or street, photos of elevation defects, and levy cycle if trustees are budgeting. Surveys respect gate rules; quotes arrive as fixed scopes after measurement, not SMS guesses. Meyersdal boundary homes and CBD sectional-title blocks need different induction paths — quotes list gate time separately. Stucco band repairs on older schemes include texture notes trustees can show insurers when chalking is queried. New Redruth townhouse carports are common midsize jobs — we quote soffit and pillar coatings explicitly. Verwoerdpark freehold quotes include neighbour notification wording when boards ask for it on boundary walls.",
    primaryServiceLinks: [links.bodyCorporate, links.exterior, links.stucco],
  },
  {
    slug: "glenvista",
    name: "Glenvista",
    region: "south-rand",
    metaTitle: "Glenvista Painting Contractors | South Rand",
    metaDescription:
      "Interior, exterior, and roof painting in Glenvista, Meyersdal fringe, and Verwoerdpark. Highveld UV systems for homes and sectional-title.",
    landmarks: [
      "Glenvista",
      "Meyersdal",
      "Verwoerdpark",
      "Risidale",
      "Alveda",
      "Mulbarton",
    ],
    regionalNarrative:
      "Glenvista and neighbouring Verwoerdpark, Risidale, and Alveda sit on the ridge above the N12 with views toward Meyersdal and Mulbarton — exposed elevations that chalk faster than sheltered Pretoria suburbs. Mixtures of 1980s brick-and-plaster homes, newer double-storey freehold, and sectional-title clusters create steady demand for roof painting, exterior renewals, and interior updates when families renovate kitchens or sell.\n\nHomeowners typically need full exterior programmes after insurer or valuer comments on roof age and wall condition. We walk roofs before quoting tile or sheet systems; heat-reflective options are discussed where top bedrooms overheat. Exterior prep includes fungal treatment on north faces and careful rework at window sills where previous sealant failed aesthetically. Interiors are phased room-by-room with low-VOC products when children or elderly parents remain in the house.\n\nSectional-title schemes on the Glenvista fringes appoint us for common walls, carports, and security booms that need periodic coating. Trustees receive photos and phased dates that avoid blocking the single entrance routes common in older layouts.\n\nWhatsApp the address, mention sectional title if applicable, and send photos of the worst elevation. Owner-supervised crews work across the South Rand daily; we return survey slots and a quote that separates roof, walls, and timber trim so you can phase spend if needed. Ridge wind exposure on Alveda and Glenvista north faces often needs extra wash cycles — surveys say so before colour boards. Interior phases during school holidays are common; we hold one supervisor across roof and wall days when scaffolding is already up. Mulbarton fringe schemes sometimes twin with Glenvista quotes when one board books both complexes. Risidale sectional-title rear passages are measured on surveys — they are not folded into front elevation guesses.",
    primaryServiceLinks: [links.exterior, links.roof, links.interior],
  },
  {
    slug: "roodepoort",
    name: "Roodepoort",
    region: "west-rand",
    metaTitle: "Roodepoort Painting Contractors | West Rand",
    metaDescription:
      "Exterior, interior, and roof painting in Roodepoort — Clearwater, Florida, Constantia Kloof, Weltevreden Park. Owner-supervised home programmes.",
    landmarks: [
      "Clearwater",
      "Florida",
      "Constantia Kloof",
      "Weltevreden Park",
      "Ruimsig",
      "Horizon View",
    ],
    regionalNarrative:
      "Roodepoort spans Clearwater retail corridors, Florida's older cottages, Constantia Kloof's established homes, and Weltevreden Park's mix of sectional-title and freehold on the West Rand slope. Dust from nearby development, afternoon storms, and strong UV break down exterior paint on west faces and boundary walls facing open veld. Body corporates in Horison View and similar nodes maintain painted plaster schemes where trustees want phased programmes without special levies catching owners off guard.\n\nHomeowners call for three-package refreshes: exterior walls with breathable or elastomeric stacks after proper wash and crack attention, roof coatings following a tile or sheet survey, and interiors when occupation allows sequential rooms. Constantia Kloof's larger properties sometimes need estate-style mock-ups on boundary walls where neighbours scrutinise colour — we schedule sample panels before bulk work. Sectional-title painting includes carport soffits, passage refreshes, and perimeter walls quoted with measurable areas.\n\nCommercial shopfronts along Clearwater get shorter programmes with night work options when landlords request them. Every Roodepoort quote states access — scaffold, ladders, or MEWP — so owners know pavement or driveway impact upfront.\n\nMessage street or complex name, photos, and whether you are trustee or owner-occupier. We book West Rand surveys and respond with written scopes suitable for insurer or HOA submission when you need documentation beyond a simple home repaint. Ruimsig and Weltevreden Park sectional-title gates restrict delivery windows — quotes include off-peak drum drops when HOAs request them. Clearwater landlords bundling shopfront and back-of-house paint get separate warranty notes on pedestrian versus storage zones. Horizon View bodies corporate often bundle security gate steel paint with wall programmes in one mobilisation. Constantia Kloof boundary and retaining walls are priced when surveys show height access needs beyond standard ladders.",
    primaryServiceLinks: [links.exterior, links.interior, links.roof],
  },
  {
    slug: "krugersdorp",
    name: "Krugersdorp",
    region: "west-rand",
    metaTitle: "Krugersdorp Painting Contractors | West Rand",
    metaDescription:
      "Residential, commercial, and industrial painting in Krugersdorp — Monument, Krugersdorp North, Amberfield. Exteriors, plant, and warehouse coatings.",
    landmarks: [
      "Krugersdorp North",
      "Monument",
      "Amberfield",
      "Krugersdorp CBD",
      "Rangeview",
      "Mindalore",
    ],
    regionalNarrative:
      "Krugersdorp (Mogale City) combines Krugersdorp North and Monument residential suburbs, Amberfield's newer stock, Rangeview and Mindalore townhouse growth, and CBD workshops with light industrial on the outskirts. West Rand weather and mine-district dust load exterior coatings heavily on north and west elevations. Homeowners, small business owners, and FMs for standalone commercial buildings each need painters who quote preparation honestly — failing farm-style walls cannot be fixed with one premium topcoat alone.\n\nResidential work is exterior, roof, and interior with the same owner supervision as larger jobs. Commercial painting covers small offices, retail, and medical suites with low-disruption phasing. Industrial clients in warehouse conversions or workshop parks get plant steel, blockwork, and epoxy floor lines sized for actual traffic. Monument-area heritage-leaning homes may need more careful colour matching; we document shade codes on handover.\n\nTrustees in sectional-title across Amberfield request phased scaffold with parking plans — we write those dates into quotes managing agents can circulate. Combined industrial and home portfolios under one owner are quoted as separate mobilisations unless access truly overlaps.\n\nWhatsApp location, building use, and problem photos. Krugersdorp surveys route efficiently from West Rand runs; expect a clear fixed quote after measurement rather than a per-square-metre text estimate. Monument cottages and Amberfield townhouses rarely share access — ladder-only quotes and scaffold quotes are not merged unless you ask. Workshop clients converting space to retail get floor systems named for foot traffic, not leftover industrial epoxy. CBD landlords scheduling tenant changeovers get hour-by-hour interior phases in the written scope. Mindalore and Rangeview bodies corporate often need one supervisor across two complexes when agents book back-to-back walk-throughs. Rangeview and Monument roof surveys are dated on quotes when tile age drives insurer questions before wall colour is approved.",
    primaryServiceLinks: [links.exterior, links.commercial, links.industrial],
  },
  {
    slug: "johannesburg-north",
    name: "Johannesburg North",
    region: "central",
    metaTitle: "Johannesburg North Painting Contractors",
    metaDescription:
      "Interior and exterior painting in Johannesburg North — Melville, Rosebank, Parktown, Parkhurst. Heritage homes and low-VOC occupied programmes.",
    landmarks: [
      "Melville",
      "Rosebank",
      "Parktown",
      "Parkhurst",
      "Greenside",
      "Emmarentia",
    ],
    regionalNarrative:
      "Johannesburg North covers Melville's mixed-use ridges, Rosebank's apartments and offices, Parktown's heritage stock, and Parkhurst, Greenside, and Emmarentia's family homes where plaster, face brick, and timber trim sit on older foundations that move seasonally. Boutique landlords and homeowners expect careful prep on cornices, parquet-adjacent skirtings, and fascia boards — not speed over quality. Sectional-title along Rosebank and Oxford corridors needs discreet contractor behaviour and lift access booking.\n\nInterior painting dominates winter bookings: low-VOC enamels on woodwork, ceiling stain blocking where old leaks left marks, and room sequences that let remote workers keep one zone live. Exteriors on Parktown and Parkhurst homes need crack stitching where appropriate, fungicidal wash, and systems that tolerate Johannesburg's summer downpours. Roof work on pitched tile is common before sale or insurance renewal; we document condition photos for brokers when owners request them.\n\nSmall commercial and restaurant fit-outs in Melville want night or early-morning slots to avoid trading loss. Quotes name those time premiums explicitly. Body corporates in medium-rise Rosebank blocks may add façade touch-ups to basement and lobby packages — scoped separately on the same survey visit when access allows.\n\nSend WhatsApp with suburb, property era if known, and interior or exterior priority. Owner-supervised teams respect parking and neighbour noise expectations in dense streets. We return survey times and quotes you can approve without a second site visit unless substrates surprise us. Melville restaurant landlords and Parkhurst family homes both need quiet-hour rules in writing — quotes state start and stop times. Heritage cornice repair hours are itemised so owners can phase spend across two levy years or one sale deadline. Emmarentia homes with pool cages request rust pretreatment on steel — itemised, not buried in walls.",
    primaryServiceLinks: [links.interior, links.exterior, links.roof],
  },
  {
    slug: "serengeti-estate",
    name: "Serengeti Golf & Wildlife Estate",
    region: "east-rand",
    metaTitle: "Serengeti Estate Painting | HOA Compliant",
    metaDescription:
      "HOA-compliant exterior and stucco painting at Serengeti Golf Estate — mock-ups, escorted access, low-VOC options for East Rand lifestyle stock.",
    landmarks: [
      "Serengeti Golf Course",
      "Wildlife Reserve",
      "Serengeti clubhouse",
      "Kempton Park south",
      "Birchleigh",
    ],
    regionalNarrative:
      "Serengeti Golf and Wildlife Estate is a controlled architectural environment: golf course frontages, wildlife buffers, and HOA rules that govern colour, texture, noise, and contractor access. Homeowners and body corporates cannot paint boundary walls or street-visible elevations without approved samples. Maverick works within estate inductions, escorted entry, and time windows that avoid tee-sheet peaks and residential quiet hours.\n\nBuilding stock is predominantly plastered cluster and freehold homes with estate-specified stucco, textured bands, and muted colour palettes. Stucco wall coatings need texture rebuild where impact damage occurred, breathable base coats, and sealers that match the estate technical schedule. Exterior wall painting on non-textured areas still follows HOA submission — we prepare mock-up panels on agreed walls before full elevations proceed. Roof painting on tile uses systems compatible with estate inspection lists; gutters and downpipes are coordinated so fresh walls are not stained.\n\nInterior painting for owners often happens during relocation gaps or room renovations; low-VOC products are standard when families occupy during partial work. Larger communal scopes — perimeter walls, club-adjacent structures — run with estate manager sign-off and photographic handover for HOA files.\n\nWhatsApp your stand number, HOA contact if you have one, and photos of the areas needing work. We schedule induction-friendly surveys and return quotes that include mock-up and approval time — rushing past estate boards costs more than planning upfront. Golf-front homes need fairway-facing elevations finished before major club events when estates request it — we note event blackouts in programmes. Wildlife-quiet zones mean compressor placement is agreed with estate management before day one. Birchleigh fringe homes outside full HOA rules still get estate-grade prep when selling into Serengeti. HOA submissions for Serengeti sometimes need product VOC sheets — we attach manufacturer summaries trustees request.",
    primaryServiceLinks: [links.stucco, links.bodyCorporate, links.exterior],
  },
  {
    slug: "ebotse-estate",
    name: "Ebotse Golf Estate",
    region: "east-rand",
    metaTitle: "Ebotse Estate Painting Contractors",
    metaDescription:
      "Estate painting at Ebotse Golf Estate — exteriors, stucco, body corporate programmes. Security inductions and mock-ups on East Rand golf stock.",
    landmarks: [
      "Ebotse Golf Course",
      "Ebotse clubhouse",
      "Benoni south",
      "Lakefield fringe",
      "Brentwood Park",
    ],
    regionalNarrative:
      "Ebotse Golf Estate sits on Benoni's southern golf corridor with similar lifestyle controls to other East Rand estates: security inductions, architectural review on visible elevations, and contractor behaviour rules near fairways and water features. Owners refresh exteriors when purchasing resale homes or when HOA correspondence flags sun damage on west-facing walls. Body corporates or estate-managed communal structures need programmes that do not close primary access routes during peak commute hours.\n\nHomes combine painted plaster, stone veneer accents, and tiled roofs that need coordinated roof and wall sequencing. Stucco and textured coatings require sample panels approved before bulk work — we build that hold into quotes so owners are not surprised by estate rejection mid-programme. Exterior elastomeric systems address Highveld UV on golf-facing façades where reflection off fairways accelerates chalking. Interior painting uses low-VOC timelines when families remain on site during kitchen or living-area updates.\n\nEbotse's proximity to Lakefield and Brentwood Park means some owners also own sectional-title elsewhere; we keep scopes separate per erf to avoid cross-subsidising access costs. Photographic handover supports HOA sign-off and private sale disclosures.\n\nContact via WhatsApp with erf number, estate manager details, and photos of peeling or faded areas. Surveys happen after gate clearance; quotes state induction days and mock-up phases explicitly so boards and owners can plan levy or personal spend. Brentwood Park commuters and on-estate owners often share one contractor day when security allows — scopes still split by erf for levy clarity. Clubhouse-adjacent walls may need separate estate-manager sign-off; we add that hold before bulk orders. Lakefield walk-up stock near the estate uses simpler access quotes but the same survey discipline. Benoni south commute gates mean drum delivery windows appear on quotes so guards are not surprised.",
    primaryServiceLinks: [links.bodyCorporate, links.stucco, links.exterior],
  },
  {
    slug: "meyersdal-estate",
    name: "Meyersdal Eco Estate",
    region: "south-rand",
    metaTitle: "Meyersdal Estate Painters | Low-VOC",
    metaDescription:
      "Eco-estate painting at Meyersdal — low-VOC interiors, stucco exteriors, HOA compliance, and body corporate programmes on the South Rand.",
    landmarks: [
      "Meyersdal Eco Estate",
      "Nature Reserve",
      "Meyersdal koppie",
      "Alberton north",
      "Redruth fringe",
    ],
    regionalNarrative:
      "Meyersdal Eco Estate enforces environmental and architectural control uncommon in standard suburbs: nature reserve buffers, limited noise windows, escorted contractor access, and palettes that preserve the eco-estate character. Buyers include executives building new homes, resale owners updating dated finishes, and body corporates or estate structures maintaining shared walls and gateways. Painting work must align with estate environmental expectations — low-VOC interior products, controlled waste disposal, and exterior systems approved by architectural review.\n\nExteriors favour stucco, textured plaster, and earth-tone elastomeric stacks that tolerate South Rand UV without drifting off palette. We prepare mock-ups where the HOA requires proof of texture and colour before full runs. Roof painting on tile coordinates with gutter maintenance so runoff does not streak newly approved wall colours. Interior programmes for occupied homes sequence low-odour products with ventilation plans acceptable to estate management.\n\nCommunal or multi-unit structures on the estate fringe may fall under body corporate rules; scopes then include trustee documentation and phased access through single guardhouses. Nature reserve adjacency means we keep equipment staged in agreed areas and respect wildlife quiet zones estate management communicates before start.\n\nWhatsApp stand number, architectural contact if engaged, and photos of surfaces due for work. Quotes include induction time, mock-up holds, and product names estates can verify against approved lists — not anonymous trade paint guesses. Eco-estate waste and wash-down rules affect how we stage scrapings — quotes mention containment where boards require it. Multi-storey fringe units treated as body corporate work include rope or scaffold lines separate from single-home HoA scopes. Redruth fringe sectional-title paint must not cross eco-estate product lists — we confirm before ordering. Koppie-facing elevations take extra UV product tiers — surveys say north versus south exposure plainly.",
    primaryServiceLinks: [links.stucco, links.bodyCorporate, links.interior],
  },
];

export function getLocation(slug: string) {
  return serviceLocations.find((loc) => loc.slug === slug);
}