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
    metaTitle: "Painting Contractors Midrand | Commercial & Body Corporate",
    metaDescription:
      "Owner-supervised painting in Midrand — interiors, exteriors, warehouses, and body corporate programmes around Waterfall City, Kyalami, and the N1 corridor.",
    landmarks: ["Waterfall City", "Mall of Africa", "Kyalami Business Park"],
    regionalNarrative:
      "Midrand mixes logistics parks, sectional-title growth, and commercial nodes along the N1. Maverick runs phased interior and exterior painting, warehouse coatings, and trustee-ready body corporate programmes with independent QA on agreed scopes.",
    primaryServiceLinks: [links.commercial, links.bodyCorporate, links.warehouse],
  },
  {
    slug: "sandton",
    name: "Sandton",
    region: "central",
    metaTitle: "Sandton Painting Contractors | Body Corporate & High-Rise",
    metaDescription:
      "Body corporate and commercial painting in Sandton with rope access, low-disruption phasing, and independent QA for trustees and facility managers.",
    landmarks: ["Sandton City", "The Leonardo", "Alice Lane Precinct"],
    regionalNarrative:
      "Sandton towers and sectional-title stock need discreet access, after-hours options, and AGM-ready documentation. We programme façade and common-area painting with rope or mast access where street scaffold is impractical.",
    primaryServiceLinks: [links.bodyCorporate, links.rope, links.commercial],
  },
  {
    slug: "centurion",
    name: "Centurion",
    region: "central",
    metaTitle: "Centurion Painting Contractors | Industrial & Estate",
    metaDescription:
      "Industrial, warehouse, epoxy floor, and estate painting in Centurion — Highveld, Irene, and Rooihuiskraal with production-friendly phasing.",
    landmarks: ["Centurion Mall", "Highveld Techno Park", "Irene Link"],
    regionalNarrative:
      "Centurion blends techno parks, estates, and light industrial stock. Maverick delivers factory and warehouse painting, epoxy floors, and residential exterior programmes sized for shutdown windows and HOA rules.",
    primaryServiceLinks: [links.industrial, links.epoxy, links.exterior],
  },
  {
    slug: "pretoria-east",
    name: "Pretoria East",
    region: "central",
    metaTitle: "Pretoria East Painting Contractors | Estates & Homes",
    metaDescription:
      "Estate, body corporate, roof, and exterior painting in Pretoria East — Menlyn, Faerie Glen, and Woodhill with owner-supervised crews.",
    landmarks: ["Menlyn Maine", "Woodhill Estate", "The Grove"],
    regionalNarrative:
      "Pretoria East estates and office nodes take Highveld UV hard. We programme exterior walls, roofs, and sectional-title common areas with clear colour schedules and documented handover for HOAs and body corporates.",
    primaryServiceLinks: [links.exterior, links.roof, links.bodyCorporate],
  },
  {
    slug: "benoni",
    name: "Benoni",
    region: "east-rand",
    metaTitle: "Benoni Painting Contractors | East Rand Homes & Estates",
    metaDescription:
      "Interior, exterior, roof, and body corporate painting in Benoni, Farrarmere, Rynfield, and Eastlands with independent QA on agreed scopes.",
    landmarks: ["Farrarmere", "Rynfield", "Lakefield", "Northmead", "Eastlands"],
    regionalNarrative:
      "Benoni mixes sectional-title blocks and light industrial edges. Maverick mobilises for exterior renewals, roof painting, and common-area programmes sized for trustee budgets and occupied living.",
    primaryServiceLinks: [links.bodyCorporate, links.exterior, links.roof],
  },
  {
    slug: "kempton-park",
    name: "Kempton Park",
    region: "east-rand",
    metaTitle: "Kempton Park Industrial Painting | OR Tambo Corridor",
    metaDescription:
      "Warehouse painting, epoxy floors, and industrial coatings near O.R. Tambo — Kempton Park, Allen Grove, and Glen Marais logistics nodes.",
    landmarks: ["Allen Grove", "Aston Manor", "Birch Acres", "Glen Marais"],
    regionalNarrative:
      "Kempton Park sits on the air-freight corridor with dense warehousing. HEA airless spray, epoxy floors, and line marking support 24/7 logistics with minimal shutdown windows.",
    primaryServiceLinks: [links.warehouse, links.epoxy, links.industrial],
  },
  {
    slug: "boksburg",
    name: "Boksburg",
    region: "east-rand",
    metaTitle: "Boksburg Industrial Painting Contractors | East Rand",
    metaDescription:
      "Factory painting, warehouse coatings, epoxy floors, and SANS line marking for Boksburg manufacturing and logistics sites.",
    landmarks: ["East Rand Mall", "Boksburg North", "Jet Park adjacency"],
    regionalNarrative:
      "Boksburg anchors heavy industry and logistics on the East Rand. Facility managers need corrosion-aware plant painting, traffic-rated floors, and yard marking documented with independent QA where required.",
    primaryServiceLinks: [links.industrial, links.epoxy, links.roadMarking],
  },
  {
    slug: "germiston",
    name: "Germiston",
    region: "east-rand",
    metaTitle: "Germiston Industrial Painting | Plant & Warehouse",
    metaDescription:
      "Plant painting, warehouse interiors, and epoxy flooring for Germiston manufacturing and logistics assets with OHS-aware phasing.",
    landmarks: ["Victoria Lake", "Golden Grove", "Industria"],
    regionalNarrative:
      "Germiston's manufacturing stock needs production-friendly shutdowns and live-plant safety files. Maverick sequences industrial painting and floor coatings without treating plants like residential repaints.",
    primaryServiceLinks: [links.industrial, links.epoxy, links.warehouse],
  },
  {
    slug: "isando",
    name: "Isando",
    region: "east-rand",
    metaTitle: "Isando Warehouse Painting & Epoxy Floors | Logistics",
    metaDescription:
      "Warehouse painting, epoxy floors, rope access, and line marking for Isando logistics and aviation-adjacent facilities near O.R. Tambo.",
    landmarks: ["Isando Industrial", "Jet Park", "Spartan"],
    regionalNarrative:
      "Isando concentrates distribution and cold-chain facilities that need fast-cure floors, high-reflectance interiors, and façade access without long scaffold programmes.",
    primaryServiceLinks: [links.warehouse, links.epoxy, links.rope],
  },
  {
    slug: "alberton",
    name: "Alberton",
    region: "south-rand",
    metaTitle: "Alberton Body Corporate & Estate Painting",
    metaDescription:
      "Sectional-title and estate painting in Alberton, Meyersdal, and Brackenhurst with STSMA-aware scopes and independent QA.",
    landmarks: ["Meyersdal Eco Estate", "Brackenhurst", "Randhart"],
    regionalNarrative:
      "Alberton and Meyersdal estates need HOA-compliant palettes, security inductions, and exterior programmes that respect sectional-title boundaries. Maverick supplies trustee documentation and manufacturer-backed warranties.",
    primaryServiceLinks: [links.bodyCorporate, links.exterior, links.stucco],
  },
  {
    slug: "glenvista",
    name: "Glenvista",
    region: "south-rand",
    metaTitle: "Glenvista Painting Contractors | Homes & Estates",
    metaDescription:
      "Interior, exterior, and roof painting for Glenvista homes and sectional-title schemes across the South Rand.",
    landmarks: ["Glenvista", "Meyersdal", "Verwoerdpark"],
    regionalNarrative:
      "Glenvista combines established sectional-title stock with premium freehold homes. Exterior renewals, roof coatings, and interior programmes are scoped for occupied living and Highveld UV.",
    primaryServiceLinks: [links.exterior, links.roof, links.interior],
  },
  {
    slug: "roodepoort",
    name: "Roodepoort",
    region: "west-rand",
    metaTitle: "Roodepoort Painting Contractors | West Rand Homes",
    metaDescription:
      "Interior, exterior, roof, and body corporate painting in Roodepoort — Clearwater, Florida, and Constantia Kloof.",
    landmarks: ["Clearwater", "Florida", "Constantia Kloof"],
    regionalNarrative:
      "Roodepoort homes and sectional-title schemes need durable exterior systems and clean interior finishes. Maverick programmes West Rand painting with clear quotes and owner-supervised crews.",
    primaryServiceLinks: [links.exterior, links.interior, links.roof],
  },
  {
    slug: "krugersdorp",
    name: "Krugersdorp",
    region: "west-rand",
    metaTitle: "Krugersdorp Painting Contractors | West Rand",
    metaDescription:
      "Residential, commercial, and industrial painting in Krugersdorp with exterior renewals, interiors, and warehouse coatings.",
    landmarks: ["Krugersdorp North", "Monument", "Amberfield"],
    regionalNarrative:
      "Krugersdorp mixes residential stock with commercial and light industrial assets. We deliver exterior and interior painting plus plant coatings with practical phasing for occupied sites.",
    primaryServiceLinks: [links.exterior, links.commercial, links.industrial],
  },
  {
    slug: "johannesburg-north",
    name: "Johannesburg North",
    region: "central",
    metaTitle: "Johannesburg North Painting Contractors",
    metaDescription:
      "Interior and exterior painting in Johannesburg North — Melville, Rosebank, Parktown, and Parkhurst — with low-VOC occupied programmes.",
    landmarks: ["Melville", "Rosebank", "Parktown", "Parkhurst"],
    regionalNarrative:
      "Johannesburg North mixes heritage homes, boutique commercial, and older masonry stock. Low-VOC interiors, careful exterior prep, and roof renewals are scoped after a proper site assessment.",
    primaryServiceLinks: [links.interior, links.exterior, links.roof],
  },
  {
    slug: "serengeti-estate",
    name: "Serengeti Golf & Wildlife Estate",
    region: "east-rand",
    metaTitle: "Serengeti Estate Painters | HOA Compliant",
    metaDescription:
      "HOA-compliant painting and stucco finishes for Serengeti Estate with mock-ups, low-VOC options, and security-aware access.",
    landmarks: ["Serengeti Golf Course", "Wildlife Reserve"],
    regionalNarrative:
      "Serengeti Estate requires approved finishes, escorted access, and noise curfews. Maverick runs mock-up panels and phased elevations so HOA boards lock texture and colour before full façades proceed.",
    primaryServiceLinks: [links.stucco, links.bodyCorporate, links.exterior],
  },
  {
    slug: "ebotse-estate",
    name: "Ebotse Golf Estate",
    region: "east-rand",
    metaTitle: "Ebotse Estate Painting Contractors",
    metaDescription:
      "Premium estate painting at Ebotse Golf Estate — exteriors, stucco, and body corporate programmes with security protocols.",
    landmarks: ["Ebotse Golf Course", "Luxury Estates"],
    regionalNarrative:
      "Ebotse and similar lifestyle estates need discreet programmes, estate inductions, and long-life exterior systems that handle Highveld UV. Finishes are locked with mock-ups before full elevations.",
    primaryServiceLinks: [links.bodyCorporate, links.stucco, links.exterior],
  },
  {
    slug: "meyersdal-estate",
    name: "Meyersdal Eco Estate",
    region: "south-rand",
    metaTitle: "Meyersdal Estate Painters | Low-VOC Coatings",
    metaDescription:
      "Eco-estate painting at Meyersdal with low-VOC systems, stucco finishes, HOA compliance, and body corporate programmes.",
    landmarks: ["Meyersdal Eco Estate", "Nature Reserve"],
    regionalNarrative:
      "Meyersdal Eco Estate emphasises environmental standards and architectural control. Low-VOC and premium textured systems are specified with estate-approved suppliers and documented QA on larger communal scopes.",
    primaryServiceLinks: [links.stucco, links.bodyCorporate, links.interior],
  },
];

export function getLocation(slug: string) {
  return serviceLocations.find((loc) => loc.slug === slug);
}
