import { Building, ClipboardCheck, Scroll, PaintBucket } from "lucide-react";
import { SolutionPageLayout } from "@/components/solution-page-layout";
import { withOgImage } from "@/lib/page-metadata";

export const metadata = withOgImage({
  title: "Developer Handover Painting | SANS-Aligned QA | Maverick",
  description:
    "Practical completion painting support for developers and QS teams: manufacturer data-sheet systems, high-volume programmes, and independent QA documentation for defect-free handovers.",
  path: "/solutions/for-developers",
});

const faqs = [
  {
    question: "How does independent QA help at practical completion?",
    answer:
      "Timestamped records of substrate preparation, environmental readings, and film build give developers defensible evidence during defects liability periods, reducing disputes with body corporates and incoming facility managers.",
  },
  {
    question: "Can you run high-volume painting on multi-block shells?",
    answer:
      "Yes. HEA airless and phased mobilisation cover multi-block residential and commercial shells across Gauteng logistics and estate nodes.",
  },
  {
    question: "Can you close snags before final coat?",
    answer:
      "Yes. Surface repairs, skim work, and joint touch-ups are sequenced before architectural and protective topcoats close the envelope.",
  },
  {
    question: "Do you coordinate with the project QS and engineer?",
    answer:
      "Yes. We work from issued specifications, submit method statements, and align inspection hold points with the professional team before closing coats.",
  },
  {
    question: "Which manufacturer systems do you install at handover?",
    answer:
      "We apply specified paint and coating systems from approved manufacturers with batch records and film-build logs suitable for defects liability files.",
  },
  {
    question: "How do you manage weather risk on new-build envelopes?",
    answer:
      "Programmes include substrate protection, cure windows, and contingency sequencing so partially completed areas are not left vulnerable through Highveld storm seasons.",
  },
] as const;

export default function DeveloperSolutionsPage() {
  return (
    <SolutionPageLayout
      solutionKey="developers"
      path="/solutions/for-developers"
      breadcrumbLabel="Developers"
      h1="Handover-ready painting with QA files your QS can audit."
      lead="Developers need painting programmes that survive defects liability, not cosmetic close-out coats. Maverick delivers manufacturer-aligned application and independent third-party QA so practical completion packs include measurable evidence."
      valueProps={[
        {
          title: "Manufacturer-aligned execution",
          description:
            "Mix ratios, recoat windows, and film build logged to data sheets so product warranties remain valid after handover to body corporates.",
          icon: Scroll,
          accent: "secondary" as const,
        },
        {
          title: "Independent QA reporting",
          description:
            "Fortnightly third-party inspection reduces contractor bias and gives quantity surveyors auditable quality records for retention and snag closure.",
          icon: ClipboardCheck,
          accent: "tertiary" as const,
        },
        {
          title: "Interior & exterior close-out",
          description:
            "Corridors, apartments, façades, and common areas sequenced so snags are closed before protective topcoats lock the finish.",
          icon: PaintBucket,
          accent: "secondary" as const,
        },
        {
          title: "High-volume programmes",
          description:
            "HEA airless and phased mobilisation for multi-block residential and commercial shells across Gauteng logistics and estate nodes.",
          icon: Building,
          accent: "tertiary" as const,
        },
      ]}
      narrative={{
        heading: "Cleaner handovers through painting discipline",
        paragraphs: [
          "Failed film build, uneven colour, and rushed prep are among the costliest post-handover disputes. Maverick sequences preparation, priming, and finish coats under one accountable programme with hold points specifiers can witness.",
          "Independent QA captures batch references, environmental readings, and film-build logs that support smoother transitions to sectional-title schemes.",
          "We mobilise across Midrand, Centurion, East Rand logistics corridors, and West Rand nodes with production-friendly phasing for live sites.",
        ],
      }}
      serviceLinks={[
        {
          href: "/painting/high-volume-commercial-painting",
          label: "High-volume commercial painting",
          blurb: "HEA airless programmes for large residential and commercial shells.",
        },
        {
          href: "/painting/commercial-painting",
          label: "Commercial painting",
          blurb: "Offices, clinics, and retail interiors with occupied-tenant controls.",
        },
        {
          href: "/painting/external-walls",
          label: "External wall painting",
          blurb: "Façade systems matched to Highveld UV and thermal cycling.",
        },
        {
          href: "/our-process-independent-qa",
          label: "Independent QA",
          blurb: "Our third-party inspection workflow for developer and BC handover.",
        },
      ]}
      faqs={faqs}
    />
  );
}
