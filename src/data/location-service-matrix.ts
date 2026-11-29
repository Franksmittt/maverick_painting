import type { LegalDisclaimerVariant } from "@/components/legal-disclaimer";
import type { ServiceDeepFaq } from "@/lib/service-deep-types";
import { isPaintingFocusedPath } from "@/lib/painting-focus";

export type LocationServiceMatrixEntry = {
  citySlug: string;
  serviceSlug: string;
  spokePath: string;
  spokeLabel: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  localContext: string;
  highlights: readonly string[];
  disclaimer?: LegalDisclaimerVariant;
  faqs: readonly ServiceDeepFaq[];
};

const HIGHLIGHTS_BY_SERVICE: Record<string, readonly string[]> = {
  "body-corporate": [
    "STSMA-aware phasing aligned to reserve fund and MRRP items",
    "Rope or mast access where street scaffold is impractical",
    "Manufacturer maintenance calendars for warranty validity",
    "Trustee-ready photographic and QA documentation",
  ],
  "rope-access": [
    "IRATA-aligned teams with audited rescue and tool-tethering plans",
    "Reduced scaffold footprint on towers and plant structures",
    "After-hours and security-coordinated access for CBD assets",
    "Coating QA on film build, not rope access alone",
  ],
  "commercial-painting": [
    "Occupied-tenant phasing with dust and odour controls",
    "High-build acrylic and DTM systems for façades and atria",
    "Low-VOC options for offices, clinics, and retail",
    "Documented handover for facility and property managers",
  ],
  "epoxy-floors": [
    "Slip-resistant, chemical-resistant epoxy and polyurethane builds",
    "Defined dry film thickness for forklift and hot-tire zones",
    "Rapid-cure options for minimal production shutdown",
    "Line marking bundled under one QA narrative where required",
  ],
  "warehouse-painting": [
    "HEA airless programmes for tilt-up panels and blockwork",
    "Light-reflectance upgrades to reduce lighting load",
    "Carbonation-aware prep on porous concrete envelopes",
    "Bundled epoxy floors and yard line marking available",
  ],
  "road-marking": [
    "SANS 731-compliant yard and circulation demarcation",
    "Integration with fresh epoxy or polyurethane floors",
    "Traffic-rated durability for logistics and plant routes",
    "5S and safety audit-ready layouts",
  ],
  "industrial-painting": [
    "Corrosion control on steel, cladding, and plant assets",
    "Abrasive preparation to Sa standards where specified",
    "Hot-work permits and live-plant safety files",
    "DTM and high-build systems for rapid coverage",
  ],
  "stucco-coatings": [
    "Breathable elastomeric and textured estate façades",
    "Crack and movement joint review before coating",
    "HOA mock-up panels and colour lock-in",
    "Highveld UV-resistant manufacturer stacks",
  ],
  "exterior-painting": [
    "Breathable and elastomeric exterior wall systems",
    "Proper surface prep before decorative coats",
    "Colour schedules locked with mock-ups where required",
    "Phased access for occupied homes and estates",
  ],
  "interior-painting": [
    "Dustless preparation for occupied interiors",
    "Low-VOC systems for homes and offices",
    "Feature walls and full-room programmes",
    "Clean handover with touch-up packs",
  ],
  "roof-painting": [
    "Heat-reflective coatings for Highveld UV",
    "Tile and metal roof restoration systems",
    "Membrane-compatible protection courses",
    "Safety-aware roof access and fall protection",
  ],
};

const DEFAULT_HIGHLIGHTS = [
  "On-site assessment with photographic condition documentation",
  "Manufacturer-backed systems applied to published data sheets",
  "Independent third-party QA available on agreed scopes",
  "Phased execution to reduce disruption for occupants and operations",
] as const;

function entry(
  citySlug: string,
  cityName: string,
  serviceSlug: string,
  spokePath: string,
  spokeLabel: string,
  localContext: string,
  disclaimer: LegalDisclaimerVariant | undefined,
  extraFaqs: readonly ServiceDeepFaq[] = [],
): LocationServiceMatrixEntry {
  const highlights = HIGHLIGHTS_BY_SERVICE[serviceSlug] ?? DEFAULT_HIGHLIGHTS;
  return {
    citySlug,
    serviceSlug,
    spokePath,
    spokeLabel,
    metaTitle: `${spokeLabel} in ${cityName} | Maverick Painters`,
    metaDescription: `Professional ${spokeLabel.toLowerCase()} in ${cityName}, Gauteng. Owner-supervised crews, clear quotes, and independent QA for homes, estates, and commercial assets.`,
    h1: `${spokeLabel} in ${cityName}.`,
    lead: `Localised ${spokeLabel.toLowerCase()} for assets in ${cityName}, scoped to regional building stock, access constraints, and the documentation trustees and facility managers need.`,
    localContext,
    highlights,
    disclaimer,
    faqs: [
      {
        question: `Do you mobilise quickly in ${cityName}?`,
        answer: `Yes. We maintain Gauteng-wide crews and can schedule condition assessments near your asset, typically within a few business days subject to access and safety file requirements.`,
      },
      {
        question: "How does independent QA work on local programmes?",
        answer:
          "On agreed scopes, a third-party inspector verifies preparation, environmental conditions, and dry film thickness, producing reports trustees and insurers can file without relying on contractor self-certification.",
      },
      {
        question: `What documentation do you supply for ${cityName} projects?`,
        answer:
          "Photographic condition packs, manufacturer data sheet adherence records, and QA reports support MRRP updates, AGM packs, and insurer maintenance-of-cover arguments.",
      },
      {
        question: "Can you combine this service with related painting scopes?",
        answer:
          "Yes. Local programmes often bundle interior, exterior, roof, floors, and access painting under one project manager with shared QA reporting.",
      },
      {
        question: "Do you coordinate with managing agents on sectional-title sites?",
        answer:
          "Yes. We align phased access, resident communication, and inspection hold points with managing agents and trustees before mobilisation.",
      },
      {
        question: `How do I book a ${spokeLabel.toLowerCase()} quote in ${cityName}?`,
        answer:
          "WhatsApp or call with the asset address, access constraints, and photos. We confirm scope against our full service methodology and schedule a site visit.",
      },
      ...extraFaqs,
    ],
  };
}

const ALL_LOCATION_SERVICE_MATRIX: LocationServiceMatrixEntry[] = [
  entry(
    "sandton",
    "Sandton",
    "body-corporate",
    "/painting/body-corporate",
    "Body corporate painting",
    "Trustees in Sandton face fiduciary scrutiny on MRRP items and façade renewals. Maverick phases high-rise programmes with rope or mast access where scaffold is impractical, with AGM-ready QA documentation.",
    "stsma",
  ),
  entry(
    "sandton",
    "Sandton",
    "rope-access",
    "/access-solutions/rope-access-painting",
    "Rope access painting",
    "Alice Lane and Sandton CBD towers favour rope access to reduce street scaffold, security exposure, and programme length. Our IRATA-aligned teams coordinate with body corporate access protocols and after-hours logistics.",
    undefined,
  ),
  entry(
    "midrand",
    "Midrand",
    "commercial-painting",
    "/painting/commercial-painting",
    "Commercial painting",
    "Waterfall City and Kyalami business parks combine logistics façades, atria, and sectional-title interfaces. Programmes balance occupied-tenant phasing with manufacturer maintenance calendars.",
    undefined,
  ),
  entry(
    "midrand",
    "Midrand",
    "epoxy-floors",
    "/painting/epoxy-floors",
    "Epoxy flooring",
    "Midrand distribution and light-industrial floors endure forklift traffic, chemical splash, and thermal shock. We specify slip-resistant, high-build epoxy and polyurethane systems with documented DFT for warranty validity.",
    undefined,
  ),
  entry(
    "centurion",
    "Centurion",
    "industrial-painting",
    "/painting/industrial",
    "Industrial painting",
    "Centurion techno parks and light industrial nodes need corrosion-aware plant painting with production-friendly shutdown windows.",
    undefined,
  ),
  entry(
    "centurion",
    "Centurion",
    "epoxy-floors",
    "/painting/epoxy-floors",
    "Epoxy flooring",
    "Warehouses and workshops around Highveld and Irene need durable epoxy floors that survive forklift traffic and cleaning regimes.",
    undefined,
  ),
  entry(
    "pretoria-east",
    "Pretoria East",
    "exterior-painting",
    "/painting/external-walls",
    "Exterior painting",
    "Menlyn and Woodhill estates take Highveld UV hard. Exterior wall programmes use breathable systems with HOA colour lock-in before full elevations.",
    undefined,
  ),
  entry(
    "pretoria-east",
    "Pretoria East",
    "roof-painting",
    "/painting/roof-painting",
    "Roof painting",
    "Pretoria East tile and metal roofs benefit from heat-reflective coatings and restoration systems sized for estate access rules.",
    undefined,
  ),
  entry(
    "isando",
    "Isando",
    "warehouse-painting",
    "/painting/warehouse-painting",
    "Warehouse painting",
    "Tilt-up panels and internal blockwork in Isando benefit from HEA airless programmes that lift luminance and protect against carbonation, often bundled with floor and line-marking scopes.",
    undefined,
  ),
  entry(
    "isando",
    "Isando",
    "epoxy-floors",
    "/painting/epoxy-floors",
    "Epoxy flooring",
    "Warehouse and production floors near OR Tambo industrial corridors require high-build epoxy with defined slip resistance and hot-tire resistance at loading bays.",
    undefined,
  ),
  entry(
    "isando",
    "Isando",
    "road-marking",
    "/painting/road-marking",
    "SANS line marking",
    "Distribution yards and plant circulation routes in Isando need SANS 731-compliant demarcation integrated with fresh floor coatings for a single QA file.",
    undefined,
  ),
  entry(
    "boksburg",
    "Boksburg",
    "industrial-painting",
    "/painting/industrial",
    "Industrial painting",
    "Boksburg manufacturing and logistics assets face corrosion on structural steel and cladding. Maverick sequences abrasive preparation and DTM coatings under manufacturer specifications.",
    undefined,
  ),
  entry(
    "boksburg",
    "Boksburg",
    "epoxy-floors",
    "/painting/epoxy-floors",
    "Epoxy flooring",
    "Heavy forklift and chemical exposure in Boksburg plants demands defined film build and repair protocols, documented for insurer and ISO audits.",
    undefined,
  ),
  entry(
    "boksburg",
    "Boksburg",
    "road-marking",
    "/painting/road-marking",
    "SANS line marking",
    "Yard safety and 5S compliance in Boksburg industrial sites start with durable line marking tied to refreshed floor coatings.",
    undefined,
  ),
  entry(
    "germiston",
    "Germiston",
    "industrial-painting",
    "/painting/industrial",
    "Industrial painting",
    "Plant and warehouse envelopes in Germiston require corrosion control coordinated with production shutdowns and hot-work permits.",
    undefined,
  ),
  entry(
    "germiston",
    "Germiston",
    "epoxy-floors",
    "/painting/epoxy-floors",
    "Epoxy flooring",
    "Germiston manufacturing floors need chemical-resistant epoxy systems with shutdown windows matched to production schedules.",
    undefined,
  ),
  entry(
    "kempton-park",
    "Kempton Park",
    "warehouse-painting",
    "/painting/warehouse-painting",
    "Warehouse painting",
    "Logistics parks around Kempton Park need rapid-coverage exterior and interior programmes that improve reflectance without extended tenant disruption.",
    undefined,
  ),
  entry(
    "kempton-park",
    "Kempton Park",
    "epoxy-floors",
    "/painting/epoxy-floors",
    "Epoxy flooring",
    "Distribution centres in Kempton Park benefit from seamless epoxy with defined slip resistance at loading docks and pedestrian zones.",
    undefined,
  ),
  entry(
    "benoni",
    "Benoni",
    "rope-access",
    "/access-solutions/rope-access-painting",
    "Rope access painting",
    "Benoni commercial and sectional-title assets with height access constraints use rope teams to avoid costly scaffold cycles on towers and plant structures.",
    undefined,
  ),
  entry(
    "benoni",
    "Benoni",
    "industrial-painting",
    "/painting/industrial",
    "Industrial painting",
    "East Rand industrial stock in Benoni pairs corrosion control with exterior plant coatings sized for light industrial parks.",
    undefined,
  ),
  entry(
    "benoni",
    "Benoni",
    "body-corporate",
    "/painting/body-corporate",
    "Body corporate painting",
    "Benoni sectional-title schemes need reserve-friendly exterior programmes and trustee documentation for AGMs.",
    "stsma",
  ),
  entry(
    "alberton",
    "Alberton",
    "body-corporate",
    "/painting/body-corporate",
    "Body corporate painting",
    "Alberton sectional-title schemes need STSMA-aware phasing, reserve-friendly budgets, and QA files managing agents can present at AGMs.",
    "stsma",
  ),
  entry(
    "alberton",
    "Alberton",
    "exterior-painting",
    "/painting/external-walls",
    "Exterior painting",
    "Alberton estates and freehold homes need durable exterior systems with HOA-compliant colour schedules.",
    undefined,
  ),
  entry(
    "glenvista",
    "Glenvista",
    "body-corporate",
    "/painting/body-corporate",
    "Body corporate painting",
    "Glenvista sectional-title façades and common property renewals are phased to protect landscaping and access routes while meeting manufacturer maintenance windows.",
    "stsma",
  ),
  entry(
    "glenvista",
    "Glenvista",
    "roof-painting",
    "/painting/roof-painting",
    "Roof painting",
    "South Rand tile roofs in Glenvista benefit from heat-reflective restoration systems scoped for occupied estates.",
    undefined,
  ),
  entry(
    "roodepoort",
    "Roodepoort",
    "exterior-painting",
    "/painting/external-walls",
    "Exterior painting",
    "Roodepoort homes and sectional-title stock need durable exterior coatings that handle West Rand weather with clean prep and clear colour schedules.",
    undefined,
  ),
  entry(
    "roodepoort",
    "Roodepoort",
    "interior-painting",
    "/painting/interior-painting",
    "Interior painting",
    "Occupied Roodepoort homes and offices get dustless prep and low-VOC interior programmes with practical room-by-room phasing.",
    undefined,
  ),
  entry(
    "roodepoort",
    "Roodepoort",
    "roof-painting",
    "/painting/roof-painting",
    "Roof painting",
    "West Rand roofs around Clearwater and Florida benefit from heat-reflective coatings and restoration systems with safety-aware access.",
    undefined,
  ),
  entry(
    "krugersdorp",
    "Krugersdorp",
    "exterior-painting",
    "/painting/external-walls",
    "Exterior painting",
    "Krugersdorp residential and commercial façades need proper prep and Highveld-ready exterior systems with owner-supervised crews.",
    undefined,
  ),
  entry(
    "krugersdorp",
    "Krugersdorp",
    "commercial-painting",
    "/painting/commercial-painting",
    "Commercial painting",
    "Krugersdorp offices and light commercial assets get occupied-tenant phasing with low-disruption interior and exterior programmes.",
    undefined,
  ),
  entry(
    "krugersdorp",
    "Krugersdorp",
    "industrial-painting",
    "/painting/industrial",
    "Industrial painting",
    "West Rand light industrial stock around Krugersdorp needs corrosion-aware plant painting with practical shutdown windows.",
    undefined,
  ),
  entry(
    "johannesburg-north",
    "Johannesburg North",
    "body-corporate",
    "/painting/body-corporate",
    "Body corporate painting",
    "North Johannesburg sectional-title and mixed-use schemes require trustee-ready documentation and phased exterior programmes.",
    "stsma",
  ),
  entry(
    "johannesburg-north",
    "Johannesburg North",
    "interior-painting",
    "/painting/interior-painting",
    "Interior painting",
    "Melville, Rosebank, and Parktown interiors need careful prep on older stock with low-VOC systems for occupied homes and boutique commercial spaces.",
    undefined,
  ),
  entry(
    "serengeti-estate",
    "Serengeti Estate",
    "body-corporate",
    "/painting/body-corporate",
    "Body corporate painting",
    "Estate-scale sectional-title programmes in Serengeti demand consistent colour schedules, access control, and manufacturer-backed exterior systems.",
    "stsma",
  ),
  entry(
    "serengeti-estate",
    "Serengeti Estate",
    "stucco-coatings",
    "/painting/stucco-wall-coatings",
    "Stucco wall coatings",
    "Serengeti façades use HOA-approved textured and elastomeric systems locked with mock-up panels before full elevations.",
    undefined,
  ),
  entry(
    "meyersdal-estate",
    "Meyersdal Estate",
    "stucco-coatings",
    "/painting/stucco-wall-coatings",
    "Stucco wall coatings",
    "Meyersdal estate façades use textured and elastomeric stucco systems that must breathe while resisting Highveld UV, specified with crack and movement joint review.",
    undefined,
  ),
  entry(
    "meyersdal-estate",
    "Meyersdal Estate",
    "body-corporate",
    "/painting/body-corporate",
    "Body corporate painting",
    "High-end Meyersdal sectional-title stock expects discreet phasing, security coordination, and independent QA on major renewals.",
    "stsma",
  ),
  entry(
    "ebotse-estate",
    "Ebotse Estate",
    "body-corporate",
    "/painting/body-corporate",
    "Body corporate painting",
    "Ebotse body corporates benefit from integrated painting programmes and QA documentation for MRRP updates.",
    "stsma",
  ),
  entry(
    "ebotse-estate",
    "Ebotse Estate",
    "stucco-coatings",
    "/painting/stucco-wall-coatings",
    "Stucco wall coatings",
    "Ebotse lifestyle estates specify premium exterior finishes with security inductions and mock-up lock-in before full façade programmes.",
    undefined,
  ),
];

/** Public location×service pages kept after the painting-only reposition. */
export const locationServiceMatrix: LocationServiceMatrixEntry[] =
  ALL_LOCATION_SERVICE_MATRIX.filter((entry) =>
    isPaintingFocusedPath(entry.spokePath),
  );

export function getLocationServiceEntry(citySlug: string, serviceSlug: string) {
  return locationServiceMatrix.find(
    (e) => e.citySlug === citySlug && e.serviceSlug === serviceSlug,
  );
}

export function getMatrixEntriesForCity(citySlug: string) {
  return locationServiceMatrix.filter((e) => e.citySlug === citySlug);
}

export function getLocationServiceMatrixPaths() {
  return locationServiceMatrix.map((e) => `/locations/${e.citySlug}/${e.serviceSlug}`);
}
