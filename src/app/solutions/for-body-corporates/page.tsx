import { ClipboardCheck, MessageCircle, Scroll, Paintbrush } from "lucide-react";
import { SolutionPageLayout } from "@/components/solution-page-layout";
import { withOgImage } from "@/lib/page-metadata";

export const metadata = withOgImage({
  title: "Body Corporate Painting | STSMA-Aligned Programmes | Maverick",
  description:
    "STSMA-aware exterior and common-area painting for Gauteng body corporates: phased renewals, rope access, and independent QA with manufacturer-backed guarantees.",
  path: "/solutions/for-body-corporates",
});

const faqs = [
  {
    question: "What is a 10-year maintenance plan under the STSMA?",
    answer:
      "Prescribed Management Rule 22 requires a written Maintenance, Repair and Replacement Plan (MRRP) covering major capital items over ten years, funded from the reserve fund. Maverick supplies condition data and scoped painting quotations to support plan updates; we do not draft legal PMR documents.",
  },
  {
    question: "How do you paint occupied sectional-title buildings?",
    answer:
      "We phase elevations, coordinate resident communication, and use rope or mast access where street scaffold is impractical, keeping disruption low for occupied units.",
  },
  {
    question: "How does independent QA protect trustees?",
    answer:
      "Third-party verification of preparation, film build, and adherence to specifications creates an auditable file for AGMs, insurers, and CSOS disputes, reducing allegations of self-monitored contractor bias.",
  },
  {
    question: "Can Maverick help update our 10-year maintenance plan?",
    answer:
      "We supply condition surveys, photographic logs, and scoped painting quotations trustees can map to MRRP line items. Legal drafting of PMR documents remains with your managing agent or attorney.",
  },
  {
    question: "Do you handle interiors and exteriors in one programme?",
    answer:
      "Yes. Common-property façades, corridors, parking decks, and selected interior scopes can run under one project manager with shared QA reporting.",
  },
] as const;

export default function BodyCorporateSolutionsPage() {
  return (
    <SolutionPageLayout
      solutionKey="body-corporates"
      path="/solutions/for-body-corporates"
      breadcrumbLabel="Body corporates"
      h1="Sectional-title painting trustees can defend at the AGM."
      lead="Trustees are not buying paint alone — they are managing fiduciary risk under the STSMA. Maverick delivers phased exterior and common-area painting programmes with manufacturer-backed systems and independent third-party QA your managing agent can file."
      valueProps={[
        {
          title: "STSMA & MRRP alignment",
          description:
            "Condition surveys, photographic logs, and phased painting scopes that map to reserve fund planning, supporting PMR 22 without surprise special levies.",
          icon: Scroll,
          accent: "secondary" as const,
        },
        {
          title: "Independent QA",
          description:
            "Bi-weekly third-party reporting on preparation, film build, and manufacturer compliance, so trustees are not relying on the contractor marking their own homework.",
          icon: ClipboardCheck,
          accent: "tertiary" as const,
        },
        {
          title: "Exterior programmes that last",
          description:
            "Substrate preparation, elastomeric and high-build systems, and UV-aware product choices so the next repaint cycle is not forced by early failure.",
          icon: Paintbrush,
          accent: "secondary" as const,
        },
        {
          title: "Low-disruption access",
          description:
            "Rope access, phased elevations, and resident communication plans reduce scaffold footprints and estate security friction on Sandton, Alberton, and South Rand complexes.",
          icon: MessageCircle,
          accent: "tertiary" as const,
        },
      ]}
      narrative={{
        heading: "Common property painting with clear documentation",
        paragraphs: [
          "The body corporate maintains common property, including exterior walls, roofs, and shared structures. Maverick scopes painting work with clear technical boundaries documented for insurers and managing agents.",
          "Manufacturer-backed systems plus independent QA create evidence of reasonable care for AGM packs — context only; we do not provide legal or insurance advice.",
          "South Rand and Highveld assets face intense UV and thermal cycling. Coating choices must match exposure on north and west elevations, not a single spec recycled from another complex.",
        ],
      }}
      serviceLinks={[
        {
          href: "/painting/body-corporate",
          label: "Body corporate painting",
          blurb: "Phased exterior programmes, rope access, and QA packs for sectional-title towers and estates.",
        },
        {
          href: "/painting/external-walls",
          label: "External wall painting",
          blurb: "Breathable and elastomeric façade coatings with access planning.",
        },
        {
          href: "/painting/parking-garage-painting",
          label: "Parking garage painting",
          blurb: "Deck prep and traffic-rated coatings for common-property parking structures.",
        },
        {
          href: "/our-process-independent-qa",
          label: "Independent QA process",
          blurb: "How third-party inspection de-risks multi-million rand common property spend.",
        },
      ]}
      faqs={faqs}
      legalDisclaimer="stsma"
    />
  );
}
