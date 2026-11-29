import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqSection } from "@/components/faq-section";
import { ServicesOverview } from "@/components/services/services-overview";
import { withOgImage } from "@/lib/page-metadata";

export const metadata = withOgImage({
  title: "Painting Services in Gauteng | Interior, Exterior & Industrial",
  description:
    "Interior, exterior, roof, body corporate, warehouse, and industrial painting programmes with independent QA across Johannesburg, Pretoria, and the East, West, and South Rand.",
  path: "/services",
});

const servicesFaq = [
  {
    question: "What painting services does Maverick offer?",
    answer:
      "We deliver interior and exterior painting, roof painting, body corporate renewals, industrial and warehouse programmes, epoxy flooring, parking garage coatings, stucco systems, road marking, high-volume airless spray, and rope access façade painting.",
  },
  {
    question: "Do you handle residential and commercial painting in one contract?",
    answer:
      "Yes. Our teams programme occupied interiors, estate façades, logistics hubs, and high-access work under one accountable project manager with shared QA reporting.",
  },
  {
    question: "How do you guarantee compliance and warranties?",
    answer:
      "We partner with leading manufacturers, document film thickness with third-party inspectors on agreed scopes, and co-sign workmanship and product guarantees ranging from 5 to 15 years.",
  },
  {
    question: "Which Gauteng regions do you cover?",
    answer:
      "We programme work across Central Gauteng, the East Rand, West Rand, and South Rand, including Sandton, Midrand, Boksburg, Roodepoort, Alberton, and surrounding industrial and sectional-title nodes.",
  },
  {
    question: "What is independent third-party QA?",
    answer:
      "On agreed scopes, a separate inspector verifies surface preparation, environmental conditions, and dry film thickness, producing bi-weekly reports trustees and facility managers can defend at AGMs.",
  },
  {
    question: "Can you paint while a building stays occupied?",
    answer:
      "Yes. We plan dust, odour, and access controls for occupied homes, offices, clinics, estates, and live industrial sites, including after-hours windows when required.",
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-[#080808] pt-24 text-zinc-300 antialiased">
      <Breadcrumbs items={[{ label: "Services", href: "/services" }]} />
      <ServicesOverview />
      <FaqSection
        headingId="services-faq-heading"
        title="Services & procurement FAQs"
        subtitle="How Maverick scopes painting programmes for Gauteng homes, estates, and commercial assets."
        items={servicesFaq}
        schemaPath="/services"
      />
    </div>
  );
}
