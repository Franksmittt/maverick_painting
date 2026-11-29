import {
  SERVICE_OVERVIEW_TAGS,
  type ServiceSpokeLink,
} from "@/data/service-spoke-links";
import type { HomeFeaturedService } from "@/data/home-page-content";

export const SERVICES_ADDITIONAL_HUBS = [
  {
    title: "Access solutions",
    description:
      "IRATA rope access, scaffold coordination, and hybrid programmes for high-rise façades and towers.",
    href: "/access-solutions",
    image: "/images/access-solutions-method.jpg",
    tags: [
      { label: "Rope access painting", href: "/access-solutions/rope-access-painting" },
      { label: "Body corporate façades", href: "/painting/body-corporate" },
    ],
  },
] as const;

export const SERVICES_VISUAL_STRIP = [
  {
    src: "/images/painting-interior-01.jpg",
    alt: "Interior painting programme on a Gauteng commercial asset",
  },
  {
    src: "/images/painting-external-walls-01.jpg",
    alt: "Exterior façade painting on a Gauteng building",
  },
  {
    src: "/images/painting-roof-painting-01.jpg",
    alt: "Roof painting and restoration on a Gauteng property",
  },
] as const;

const SPOKE_CATEGORY: Record<
  keyof typeof SERVICE_OVERVIEW_TAGS,
  HomeFeaturedService["category"]
> = {
  interior: "Interior",
  exterior: "Exterior",
  industrial: "Industrial",
  roofAccess: "Roof & access",
};

const SPOKE_IMAGES: Record<string, string> = {
  "/painting/body-corporate": "/images/painting-body-corporate-01.jpg",
  "/painting/industrial": "/images/painting-industrial-01.jpg",
  "/painting/commercial-painting": "/images/painting-commercial-01.jpg",
  "/painting/interior-painting": "/images/painting-interior-01.jpg",
  "/painting/internal-walls": "/images/painting-internal-walls-01.jpg",
  "/painting/external-walls": "/images/painting-external-walls-01.jpg",
  "/painting/high-volume-commercial-painting": "/images/painting-high-volume-commercial-01.jpg",
  "/access-solutions/rope-access-painting": "/images/access-rope-access-01.jpg",
  "/painting/roof-painting": "/images/painting-roof-painting-01.jpg",
  "/painting/warehouse-painting": "/images/painting-warehouse-01.jpg",
  "/painting/epoxy-floors": "/images/coatings-industrial-epoxy-completed-floor.jpg",
  "/painting/parking-garage-painting": "/images/painting-parking-garage-01.jpg",
  "/painting/stucco-wall-coatings": "/images/painting-stucco-01.jpg",
  "/painting/road-marking": "/images/painting-road-marking-01.jpg",
};

const SPOKE_DESCRIPTIONS: Record<string, string> = {
  "/painting/body-corporate":
    "Phased exterior programmes with trustee-ready QA documentation.",
  "/painting/industrial":
    "Production-friendly phasing and protective plant coatings.",
  "/painting/commercial-painting":
    "Low-VOC and hygienic coatings for offices, clinics, and retail.",
  "/painting/interior-painting":
    "Dustless preparation and low-VOC systems for occupied interiors.",
  "/painting/internal-walls":
    "Wall repairs, skim preparation, and feature finishes inside homes and offices.",
  "/painting/external-walls":
    "Breathable and elastomeric exterior wall coatings with façade access.",
  "/painting/high-volume-commercial-painting":
    "HEA airless spray for warehouses, logistics hubs, and large façades.",
  "/access-solutions/rope-access-painting":
    "IRATA-aligned façade work without full scaffold footprint.",
  "/painting/roof-painting":
    "Heat-reflective coatings and membrane-compatible roof protection courses.",
  "/painting/warehouse-painting":
    "Industrial interior coatings and production-friendly phasing for logistics sites.",
  "/painting/epoxy-floors":
    "Heavy-duty epoxy and polyurethane floors for warehouses, factories, and logistics hubs.",
  "/painting/parking-garage-painting":
    "Deck prep and traffic-rated coatings for parking structures.",
  "/painting/stucco-wall-coatings":
    "Interior and exterior stucco, elastomeric crack-defense, and textured wall finishes.",
  "/painting/road-marking":
    "SANS-aligned yard marking, MMA cold plastic, and traffic paints.",
};

function spokeToFeatured(
  category: keyof typeof SERVICE_OVERVIEW_TAGS,
  tag: ServiceSpokeLink,
): HomeFeaturedService {
  return {
    title: tag.label,
    description:
      SPOKE_DESCRIPTIONS[tag.href] ??
      `Specialist ${tag.label.toLowerCase()} programmes across Gauteng.`,
    href: tag.href,
    image: SPOKE_IMAGES[tag.href] ?? "/images/munyaka-midrand.jpg",
    category: SPOKE_CATEGORY[category],
  };
}

/** Client priority focuses — shown first on /services, then every other spoke. */
const FEATURED_SERVICE_HREFS = [
  "/painting/interior-painting",
  "/painting/external-walls",
  "/painting/roof-painting",
] as const;

const ALL_SPOKES_UNORDERED: HomeFeaturedService[] = (
  Object.keys(SERVICE_OVERVIEW_TAGS) as Array<keyof typeof SERVICE_OVERVIEW_TAGS>
).flatMap((category) =>
  SERVICE_OVERVIEW_TAGS[category].map((tag) => spokeToFeatured(category, tag)),
);

/** Every painting spoke linked from SERVICE_OVERVIEW_TAGS — used on /services only. */
export const SERVICES_ALL_SPOKES: HomeFeaturedService[] = [
  ...FEATURED_SERVICE_HREFS.map(
    (href) => ALL_SPOKES_UNORDERED.find((service) => service.href === href)!,
  ),
  ...ALL_SPOKES_UNORDERED.filter(
    (service) =>
      !(FEATURED_SERVICE_HREFS as readonly string[]).includes(service.href),
  ),
];
