export type SocialProfiles = {
  linkedin: string;
  facebook: string;
  instagram?: string;
  youtube?: string;
};

export type SiteAddress = {
  /** Optional — omit when the business has no public walk-in office. */
  street?: string;
  suburb?: string;
  city: string;
  region: string;
  postalCode?: string;
  country: string;
  latitude?: number;
  longitude?: number;
};

/** Primary mobilisation corridors shown on contact / footer (no public office). */
export const serviceRegionLinks = [
  { href: "/locations/west-rand", label: "West Rand" },
  { href: "/locations/east-rand", label: "East Rand" },
  { href: "/locations/south-rand", label: "South Rand" },
] as const;

export const siteConfig = {
  name: "Maverick Painting Contractors",
  shortName: "Maverick Painting",
  legalName: "Maverick Painting Contractors",
  slogan: "Owner supervised interior, exterior & industrial painting",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.maverickpainting.co.za",
  defaultOgImage: "/images/munyaka-midrand.jpg",
  description:
    "Owner supervised painting contractors in Gauteng specialising in interior, exterior, roof, body corporate, and industrial painting with independent QA for trustees, developers, and facility managers.",
  keywords: [
    "painting contractors gauteng",
    "painting contractors johannesburg",
    "commercial painting johannesburg",
    "industrial painting south africa",
    "body corporate painting",
    "exterior painting gauteng",
    "interior painting johannesburg",
    "rope access painters gauteng",
    "independent qa coating inspection",
    "roof painting contractors",
    "interior painting services",
    "epoxy flooring gauteng",
    "warehouse painting",
    "dustless sanding",
    "low-VOC paints",
    "tile roof restoration",
    "heat-reflective roof paint",
    "parking garage painting",
    "road marking contractors",
    "after-hours painting",
    "stucco wall coatings",
    "factory painting johannesburg",
    "estate painting gauteng",
  ],
  email: "maverickpainters1984@gmail.com",
  phoneNumber: "+27 82 627 7082",
  whatsapp: "https://wa.me/27826277082",
  twitterHandle: "@maverickpainting",
  social: {
    linkedin: "https://www.linkedin.com/company/maverickpainting",
    /** Canonical Facebook Page (same id as the people/ URL). */
    facebook: "https://www.facebook.com/profile.php?id=61586004524227",
    instagram: "https://www.instagram.com/maverickpainting",
  } satisfies SocialProfiles,
  /** Service-area business — no public walk-in office; maps to Gauteng coverage. */
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=West+Rand+East+Rand+South+Rand+Gauteng+South+Africa",
  openingHours: ["Mo-Fr 07:00-17:00", "Sa 08:00-12:00"],
  priceRange: "R$$",
  address: {
    city: "Johannesburg",
    region: "Gauteng",
    country: "ZA",
  } as SiteAddress,
  serviceAreas: [
    "Gauteng",
    "Johannesburg",
    "Pretoria",
    "Midrand",
    "Centurion",
    "Sandton",
    "Benoni",
    "Boksburg",
    "Kempton Park",
    "Germiston",
    "Isando",
    "Roodepoort",
    "Krugersdorp",
    "Alberton",
    "East Rand",
    "West Rand",
    "South Rand",
  ],
  /**
   * Legacy list, sitemap is generated from `src/lib/sitemap-builder.ts` (single source of truth).
   * Kept for backwards compatibility if referenced elsewhere.
   */
  primaryPages: [] as string[],
};

export const defaultChangeFrequency = "monthly";

