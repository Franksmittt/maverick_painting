/** Canonical spoke URLs used on /services pillar tags and cross-links. */
export type ServiceSpokeLink = { label: string; href: string };

export const SERVICE_OVERVIEW_TAGS: Record<
  "interior" | "exterior" | "industrial" | "roofAccess",
  readonly ServiceSpokeLink[]
> = {
  interior: [
    { label: "Interior Painting", href: "/painting/interior-painting" },
    { label: "Internal Walls", href: "/painting/internal-walls" },
    { label: "Commercial & Healthcare Painting", href: "/painting/commercial-painting" },
  ],
  exterior: [
    { label: "External Walls", href: "/painting/external-walls" },
    { label: "Body Corporate Painting", href: "/painting/body-corporate" },
    { label: "Stucco & Wall Coatings", href: "/painting/stucco-wall-coatings" },
    { label: "Parking Garage Painting", href: "/painting/parking-garage-painting" },
  ],
  industrial: [
    { label: "Industrial & Factory Painting", href: "/painting/industrial" },
    { label: "Warehouse Painting", href: "/painting/warehouse-painting" },
    { label: "Epoxy Flooring", href: "/painting/epoxy-floors" },
    { label: "High-Volume Airless Spray", href: "/painting/high-volume-commercial-painting" },
    { label: "Road & Yard Line Marking", href: "/painting/road-marking" },
  ],
  roofAccess: [
    { label: "Roof Painting & Restoration", href: "/painting/roof-painting" },
    { label: "Rope Access Painting", href: "/access-solutions/rope-access-painting" },
  ],
};

/** Flat list of every painting spoke kept on the public site. */
export const ALL_PAINTING_SPOKES: readonly ServiceSpokeLink[] = (
  Object.keys(SERVICE_OVERVIEW_TAGS) as Array<keyof typeof SERVICE_OVERVIEW_TAGS>
).flatMap((key) => [...SERVICE_OVERVIEW_TAGS[key]]);
