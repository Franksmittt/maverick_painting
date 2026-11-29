import type { ServiceLocation } from "@/data/locations";
import type { ServiceDeepFaq } from "@/lib/service-deep-types";

export function getLocationFaqs(loc: ServiceLocation): readonly ServiceDeepFaq[] {
  const regionName =
    loc.region === "east-rand"
      ? "East Rand"
      : loc.region === "west-rand"
        ? "West Rand"
        : loc.region === "south-rand"
          ? "South Rand"
          : "Central Gauteng";

  const topServices = loc.primaryServiceLinks.map((l) => l.label.toLowerCase()).join(", ");

  return [
    {
      question: `Which suburbs and landmarks in ${loc.name} do you serve?`,
      answer: `We mobilise across ${loc.landmarks.join(", ")} and surrounding ${loc.name} nodes. Scopes are scheduled from our Gauteng operations with site-specific safety files and access coordination.`,
    },
    {
      question: `How does ${loc.name} fit into Maverick's ${regionName} programmes?`,
      answer: `${loc.regionalNarrative} See our ${regionName} regional hub for neighbouring cities and shared painting priorities.`,
    },
    {
      question: `Which painting services are most common in ${loc.name}?`,
      answer: `Typical programmes include ${topServices}. Every quote starts with a site assessment so preparation and finishes match the building stock.`,
    },
    {
      question: "Can you supply documentation for trustees or insurers?",
      answer:
        "On agreed scopes we provide photographic condition packs, manufacturer data sheet adherence records, and third-party QA reports supporting MRRP updates, AGM packs, and maintenance-of-cover arguments. We do not provide legal or insurance advice.",
    },
    {
      question: `How do I get a ${loc.name} painting quote?`,
      answer:
        "WhatsApp or call with the property address, photos, and access notes. We typically schedule a condition assessment within a few business days, subject to security inductions and occupied-building protocols.",
    },
    {
      question: "Do you coordinate with managing agents and engineers?",
      answer:
        "Yes. We supply scoped quotations, photographic condition data, and third-party QA packs that managing agents can circulate to trustees and professional teams before AGM or MRRP decisions.",
    },
  ];
}
