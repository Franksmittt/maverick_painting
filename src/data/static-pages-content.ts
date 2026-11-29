export const SOLUTION_PAGE_IMAGES = {
  homeowners: {
    hero: {
      src: "/images/painting-body-corporate-estate.jpg",
      alt: "Premium residential and estate exterior painting in Gauteng",
    },
    triptych: [
      { src: "/images/painting-interior-01.jpg", alt: "Interior painting for Gauteng homes" },
      { src: "/images/painting-commercial-healthcare.jpg", alt: "Low-VOC interior painting in occupied homes" },
      { src: "/images/painting-roof-painting-01.jpg", alt: "Roof painting on residential stock" },
    ],
    editorial: {
      src: "/images/greencreek-estate.jpg",
      alt: "Estate and townhouse exterior painting in Gauteng",
    },
  },
  "body-corporates": {
    hero: {
      src: "/images/painting-body-corporate-sandton.jpg",
      alt: "Sectional-title tower painting with rope access in Sandton",
    },
    triptych: [
      { src: "/images/painting-body-corporate-qa.jpg", alt: "Body corporate programme with QA documentation" },
      { src: "/images/painting-external-walls-01.jpg", alt: "Façade painting on sectional-title stock" },
      { src: "/images/painting-parking-garage-01.jpg", alt: "Parking garage painting for sectional-title schemes" },
    ],
    editorial: {
      src: "/images/the-blyde-pretorria.jpg",
      alt: "High-rise sectional-title painting in Pretoria",
    },
  },
  developers: {
    hero: {
      src: "/images/munyaka-midrand.jpg",
      alt: "Developer handover painting at a Gauteng lifestyle estate",
    },
    triptych: [
      { src: "/images/painting-commercial-campus.jpg", alt: "Practical completion painting on a commercial campus" },
      { src: "/images/painting-high-volume-commercial-01.jpg", alt: "High-volume painting on a logistics development" },
      { src: "/images/painting-body-corporate-qa.jpg", alt: "Painting programme with documented QA sign-off" },
    ],
    editorial: {
      src: "/images/eastlands-benoni.jpg",
      alt: "Estate practical completion painting works",
    },
  },
} as const;

export type SolutionPageKey = keyof typeof SOLUTION_PAGE_IMAGES;

export const STATIC_PAGE_VISUALS = {
  contact: [
    { src: "/images/painting-body-corporate-qa.jpg", alt: "On-site assessment with documented QA" },
    { src: "/images/painting-interior-01.jpg", alt: "Interior painting assessment before specification" },
    { src: "/images/painting-industrial-coatings.jpg", alt: "Completed industrial painting programme" },
  ],
  qa: [
    { src: "/images/painting-body-corporate-qa.jpg", alt: "Independent QA documentation on a sectional-title programme" },
    { src: "/images/painting-external-walls-01.jpg", alt: "Exterior painting QA sign-off" },
    { src: "/images/painting-commercial-healthcare.jpg", alt: "Commercial interior painting audit-ready finish" },
  ],
  accreditations: [
    { src: "/images/painting-industrial-coatings.jpg", alt: "Manufacturer-approved industrial painting application" },
    { src: "/images/painting-roof-painting-01.jpg", alt: "Certified roof painting installation" },
    { src: "/images/painting-commercial-healthcare.jpg", alt: "Accredited commercial painting programme" },
  ],
  projects: [
    { src: "/images/munyaka-midrand.jpg", alt: "Munyaka Lifestyle Estate case study" },
    { src: "/images/the-blyde-pretorria.jpg", alt: "The Blyde Riverwalk Estate case study" },
    { src: "/images/eastlands-benoni.jpg", alt: "Eastlands Mature Lifestyle Estate case study" },
  ],
  blog: [
    { src: "/images/painting-body-corporate-estate.jpg", alt: "Body corporate painting guide imagery" },
    { src: "/images/painting-warehouse-01.jpg", alt: "Industrial painting technical guide imagery" },
    { src: "/images/painting-roof-painting-01.jpg", alt: "Roof painting technical guide imagery" },
  ],
} as const;
