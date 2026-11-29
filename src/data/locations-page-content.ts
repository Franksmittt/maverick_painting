export const LOCATIONS_VISUAL_STRIP = [
  {
    src: "/images/munyaka-midrand.jpg",
    alt: "Sectional-title and estate painting programme in Midrand",
  },
  {
    src: "/images/painting-body-corporate-sandton.jpg",
    alt: "High-rise body corporate painting in Sandton",
  },
  {
    src: "/images/eastlands-benoni.jpg",
    alt: "East Rand commercial and lifestyle estate painting",
  },
] as const;

export const REGION_VISUAL_STRIPS = {
  central: [
    { src: "/images/the-blyde-pretorria.jpg", alt: "Pretoria East estate façade painting" },
    { src: "/images/painting-commercial-campus.jpg", alt: "Central Gauteng commercial campus painting" },
    { src: "/images/munyaka-midrand.jpg", alt: "Midrand sectional-title painting" },
  ],
  "east-rand": [
    { src: "/images/eastlands-benoni.jpg", alt: "East Rand lifestyle estate painting" },
    { src: "/images/painting-industrial-preparation.jpg", alt: "Industrial surface preparation on the East Rand" },
    { src: "/images/painting-warehouse-01.jpg", alt: "Warehouse painting on the East Rand" },
  ],
  "west-rand": [
    { src: "/images/greencreek-estate.jpg", alt: "West Rand estate exterior painting" },
    { src: "/images/painting-external-walls-01.jpg", alt: "West Rand exterior wall painting" },
    { src: "/images/painting-interior-01.jpg", alt: "West Rand interior painting programmes" },
  ],
  "south-rand": [
    { src: "/images/painting-body-corporate-estate.jpg", alt: "South Rand townhouse estate painting" },
    { src: "/images/painting-stucco-01.jpg", alt: "Stucco and façade painting in Alberton and Glenvista" },
    { src: "/images/painting-body-corporate-qa.jpg", alt: "Body corporate programme with QA documentation" },
  ],
} as const;

export const CITY_HERO_IMAGES: Record<string, { src: string; alt: string }> = {
  midrand: { src: "/images/munyaka-midrand.jpg", alt: "Midrand sectional-title and logistics painting" },
  sandton: { src: "/images/painting-body-corporate-sandton.jpg", alt: "Sandton tower and sectional-title painting" },
  centurion: { src: "/images/painting-commercial-01.jpg", alt: "Centurion commercial painting" },
  "pretoria-east": { src: "/images/the-blyde-pretorria.jpg", alt: "Pretoria East estate painting" },
  benoni: { src: "/images/eastlands-benoni.jpg", alt: "Benoni and East Rand painting programmes" },
  "kempton-park": { src: "/images/painting-industrial-preparation.jpg", alt: "Kempton Park logistics and warehouse painting" },
  boksburg: { src: "/images/painting-industrial-corrosion.jpg", alt: "Boksburg industrial painting" },
  germiston: { src: "/images/painting-warehouse-01.jpg", alt: "Germiston warehouse and industrial painting" },
  isando: { src: "/images/painting-industrial-01.jpg", alt: "Isando industrial painting" },
  alberton: { src: "/images/painting-body-corporate-estate.jpg", alt: "Alberton sectional-title painting" },
  glenvista: { src: "/images/painting-external-walls-01.jpg", alt: "Glenvista exterior painting" },
  roodepoort: { src: "/images/painting-interior-01.jpg", alt: "Roodepoort interior and exterior painting" },
  krugersdorp: { src: "/images/greencreek-estate.jpg", alt: "Krugersdorp estate painting" },
  "johannesburg-north": { src: "/images/painting-body-corporate-qa.jpg", alt: "Johannesburg North body corporate programme" },
  "serengeti-estate": { src: "/images/greencreek-estate.jpg", alt: "Serengeti Estate exterior painting" },
  "ebotse-estate": { src: "/images/painting-body-corporate-estate.jpg", alt: "Ebotse Estate painting programme" },
  "meyersdal-estate": { src: "/images/painting-body-corporate-estate.jpg", alt: "Meyersdal Estate stucco and façade painting" },
};

export const DEFAULT_CITY_HERO = {
  src: "/images/painting-commercial-campus.jpg",
  alt: "Gauteng commercial and sectional-title painting",
};
