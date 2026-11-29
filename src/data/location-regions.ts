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
    headline: "Industrial painting, warehouses & logistics coatings",
    metaTitle: "East Rand Painting Contractors | Industrial & Warehouse",
    metaDescription:
      "Boksburg, Kempton Park, Germiston, Isando, and Benoni — warehouse painting, epoxy floors, industrial coatings, and line marking with independent QA.",
    narrative:
      "The East Rand is Gauteng's logistics and manufacturing corridor. Facility managers need plant painting, epoxy floors, HEA airless programmes, and OHS-aware phasing — not residential repaint crews. Maverick mobilises across Boksburg, Kempton Park, Germiston, Isando, Benoni, and lifestyle estates with programmes sized for production continuity.",
    focusAreas: [
      "Industrial & factory painting",
      "Warehouse interiors and exteriors",
      "Epoxy flooring for logistics hubs",
      "SANS yard and circulation line marking",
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
    headline: "Home, estate & commercial painting across the West Rand",
    metaTitle: "West Rand Painting Contractors | Roodepoort & Krugersdorp",
    metaDescription:
      "Interior, exterior, roof, and commercial painting in Roodepoort, Krugersdorp, and the West Rand with owner-supervised crews.",
    narrative:
      "The West Rand needs durable exterior systems for Highveld weather and clean interior finishes for occupied homes and offices. Maverick serves Roodepoort, Krugersdorp, and surrounding nodes with clear quotes, practical phasing, and WhatsApp-ready responses.",
    focusAreas: [
      "Exterior wall painting & renewals",
      "Interior low-VOC programmes",
      "Roof painting and restoration",
      "Light industrial and commercial coatings",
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
    headline: "Body corporate, estates & residential painting",
    metaTitle: "South Rand Body Corporate & Estate Painting",
    metaDescription:
      "Alberton, Glenvista, Meyersdal, and South Rand sectional-title schemes — exterior painting, stucco, roofs, and independent QA for trustees.",
    narrative:
      "The South Rand is dense with sectional-title and lifestyle estates where trustees need clear scopes and AGM-ready documentation. Programmes cover exterior renewals, stucco finishes, roofs, and common-area painting with manufacturer-backed warranties.",
    focusAreas: [
      "Body corporate exterior programmes",
      "Estate HOA-compliant finishes",
      "Stucco and textured wall coatings",
      "Roof painting for sectional-title stock",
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
    headline: "Sandton, Midrand, Centurion & Pretoria painting programmes",
    metaTitle: "Central Gauteng Painting Contractors | JHB & Pretoria",
    metaDescription:
      "Sandton, Midrand, Centurion, Pretoria East, and Johannesburg North — high-rise rope access, commercial painting, and estate exterior programmes.",
    narrative:
      "Central Gauteng combines financial-district towers, logistics growth along the N1, and Pretoria East estates. Maverick delivers rope-access façades, commercial interiors, warehouse coatings, and sectional-title programmes with third-party QA where appointed.",
    focusAreas: [
      "High-rise rope access & sectional-title towers",
      "Midrand logistics and commercial parks",
      "Centurion industrial painting & epoxy floors",
      "Pretoria East exterior and roof renewals",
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
