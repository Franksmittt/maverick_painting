import { SERVICE_OVERVIEW_TAGS, type ServiceSpokeLink } from "@/data/service-spoke-links";

export type HomeFeaturedService = {
  title: string;
  description: string;
  href: string;
  image: string;
  category: string;
};

export const HOME_VISUAL_STRIP = [
  {
    src: "/images/painting-body-corporate-estate.jpg",
    alt: "Body corporate exterior painting on a Gauteng estate",
  },
  {
    src: "/images/coatings-cemcrete-external-walls-01.jpg",
    alt: "Textured exterior wall coating on a Gauteng home",
  },
  {
    src: "/images/painting-interior-01.jpg",
    alt: "Clean interior paint finish with cornice detail",
  },
] as const;

export const HOME_AUDIENCES = [
  {
    title: "Body corporates & trustees",
    description:
      "STSMA-aware exterior and common-area painting programmes with independent QA documentation for sectional-title AGMs.",
    href: "/solutions/for-body-corporates",
    cta: "Body corporate solutions",
  },
  {
    title: "Developers & engineers",
    description:
      "Practical completion painting support, manufacturer-backed systems, and verifiable QA files for handover.",
    href: "/solutions/for-developers",
    cta: "Developer programmes",
  },
  {
    title: "Homeowners & facilities",
    description:
      "Interior, exterior, and roof painting across Gauteng estates, offices, and commercial facilities.",
    href: "/solutions/for-homeowners",
    cta: "Residential scopes",
  },
] as const;

export const HOME_HUB_PILLARS: {
  num: string;
  title: string;
  description: string;
  href: string;
  image: string;
  tags: readonly ServiceSpokeLink[];
}[] = [
  {
    num: "01",
    title: "Interior painting",
    description:
      "Dustless preparation, low-VOC systems, and finished interiors for homes, offices, clinics, and retail.",
    href: "/painting/interior-painting",
    image: "/images/painting-interior-01.jpg",
    tags: SERVICE_OVERVIEW_TAGS.interior,
  },
  {
    num: "02",
    title: "Exterior & façade painting",
    description:
      "Body corporate renewals, external walls, stucco systems, and parking garage coatings with QA reporting.",
    href: "/painting/external-walls",
    image: "/images/painting-external-walls-01.jpg",
    tags: SERVICE_OVERVIEW_TAGS.exterior,
  },
  {
    num: "03",
    title: "Industrial & commercial painting",
    description:
      "Factory, warehouse, epoxy floors, high-volume airless, and yard line-marking programmes for operational sites.",
    href: "/painting/industrial",
    image: "/images/painting-industrial-coatings.jpg",
    tags: SERVICE_OVERVIEW_TAGS.industrial,
  },
  {
    num: "04",
    title: "Roof & high-access painting",
    description:
      "Heat-reflective roof coatings and IRATA-aligned rope access for towers and hard-to-reach façades.",
    href: "/painting/roof-painting",
    image: "/images/painting-roof-painting-01.jpg",
    tags: SERVICE_OVERVIEW_TAGS.roofAccess,
  },
];

export const HOME_FEATURED_SERVICES: HomeFeaturedService[] = [
  {
    title: "Interior painting",
    description: "Dustless preparation and low-VOC systems for occupied interiors.",
    href: "/painting/interior-painting",
    image: "/images/painting-interior-01.jpg",
    category: "Interior",
  },
  {
    title: "External walls",
    description: "Breathable and elastomeric exterior wall coatings with façade access.",
    href: "/painting/external-walls",
    image: "/images/painting-external-walls-01.jpg",
    category: "Exterior",
  },
  {
    title: "Roof painting & restoration",
    description: "Heat-reflective coatings and membrane-compatible roof protection courses.",
    href: "/painting/roof-painting",
    image: "/images/painting-roof-painting-01.jpg",
    category: "Roof",
  },
  {
    title: "Body corporate painting",
    description: "Phased exterior programmes with trustee-ready QA documentation.",
    href: "/painting/body-corporate",
    image: "/images/painting-body-corporate-sandton.jpg",
    category: "Exterior",
  },
  {
    title: "Industrial & factory painting",
    description: "Production-friendly phasing and protective plant coatings.",
    href: "/painting/industrial",
    image: "/images/painting-industrial-corrosion.jpg",
    category: "Industrial",
  },
  {
    title: "Warehouse painting",
    description: "Industrial interior coatings and production-friendly logistics phasing.",
    href: "/painting/warehouse-painting",
    image: "/images/painting-industrial-preparation.jpg",
    category: "Industrial",
  },
  {
    title: "Epoxy flooring",
    description: "Heavy-duty epoxy and polyurethane floors for warehouses and factories.",
    href: "/painting/epoxy-floors",
    image: "/images/coatings-industrial-epoxy-completed-floor.jpg",
    category: "Industrial",
  },
  {
    title: "Commercial painting",
    description: "Low-VOC and hygienic coatings for offices, clinics, and retail.",
    href: "/painting/commercial-painting",
    image: "/images/painting-commercial-01.jpg",
    category: "Interior",
  },
  {
    title: "High-volume airless spray",
    description: "HEA airless spray for warehouses, logistics hubs, and large façades.",
    href: "/painting/high-volume-commercial-painting",
    image: "/images/painting-high-volume-commercial-01.jpg",
    category: "Industrial",
  },
  {
    title: "Rope access painting",
    description: "IRATA-aligned façade work without full scaffold footprint.",
    href: "/access-solutions/rope-access-painting",
    image: "/images/access-solutions-method.jpg",
    category: "Access",
  },
  {
    title: "Parking garage painting",
    description: "Deck prep and traffic-rated coatings for parking structures.",
    href: "/painting/parking-garage-painting",
    image: "/images/painting-parking-garage-01.jpg",
    category: "Exterior",
  },
  {
    title: "Stucco & wall coatings",
    description: "Elastomeric crack-defense and textured wall finishes.",
    href: "/painting/stucco-wall-coatings",
    image: "/images/painting-stucco-01.jpg",
    category: "Exterior",
  },
  {
    title: "Road & yard line marking",
    description: "SANS-aligned yard marking, MMA cold plastic, and traffic paints.",
    href: "/painting/road-marking",
    image: "/images/painting-road-marking-01.jpg",
    category: "Industrial",
  },
];

export const HOME_LOCATION_LINKS = [
  { label: "Central Gauteng", href: "/locations/central", blurb: "Sandton, Midrand, Centurion, Pretoria East" },
  { label: "East Rand", href: "/locations/east-rand", blurb: "Boksburg, Kempton Park, Germiston, Benoni" },
  { label: "West Rand", href: "/locations/west-rand", blurb: "Roodepoort, Krugersdorp, Randfontein" },
  { label: "South Rand", href: "/locations/south-rand", blurb: "Alberton, estates, sectional-title nodes" },
] as const;
