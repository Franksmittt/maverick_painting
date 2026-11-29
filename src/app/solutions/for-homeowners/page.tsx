import { CheckSquare, Clock, Paintbrush, Users } from "lucide-react";
import { SolutionPageLayout } from "@/components/solution-page-layout";
import { withOgImage } from "@/lib/page-metadata";

export const metadata = withOgImage({
  title: "Premium Home Painting Gauteng | Interior, Exterior & Roof | Maverick",
  description:
    "High-end residential painting for Gauteng estates and townhouses: low-VOC interiors, exterior façades, roof painting, and optional documented QA on larger scopes.",
  path: "/solutions/for-homeowners",
});

const faqs = [
  {
    question: "Do you use low-VOC paints indoors?",
    answer:
      "Yes, ultra-low and zero-VOC systems with documented ventilation guidance for occupied homes and sensitive occupants.",
  },
  {
    question: "Can you repair cracks before painting exterior walls?",
    answer:
      "Yes. We assess cracks, implement flexible fillers where appropriate, and only then apply UV-stable façade coatings suited to Gauteng thermal cycling.",
  },
  {
    question: "Do you paint roofs as well as walls?",
    answer:
      "Yes. Tile, IBR, and compatible roof coating systems after sound substrate preparation, including heat-reflective options for Highveld exposure.",
  },
  {
    question: "How long does a typical home exterior take?",
    answer:
      "Most freestanding homes complete in days to a couple of weeks depending on storeys, access, weather, and prep volume. We confirm a programme after the site assessment.",
  },
  {
    question: "Do you work in occupied homes?",
    answer:
      "Yes. Dust-controlled prep, room sequencing, and after-hours windows keep disruption manageable for families still living on site.",
  },
  {
    question: "How do I book a home assessment?",
    answer:
      "Contact us with your address and photos of the areas to paint. We typically schedule a site visit within a few business days and provide a scoped quotation with system recommendations.",
  },
] as const;

export default function HomeownerSolutionsPage() {
  return (
    <SolutionPageLayout
      solutionKey="homeowners"
      path="/solutions/for-homeowners"
      breadcrumbLabel="Homeowners"
      h1="Home painting that stands up to Gauteng weather."
      lead="On the Highveld, UV and thermal cycling destroy generic paint within seasons. Maverick prepares properly, then applies manufacturer-backed interior, exterior, and roof systems so your investment looks right and lasts."
      valueProps={[
        {
          title: "Preparation before colour",
          description:
            "Surface repair, priming, and product choice matched to substrate — not a single tin recycled across every elevation.",
          icon: Paintbrush,
          accent: "secondary" as const,
        },
        {
          title: "Low-VOC interior work",
          description:
            "Dust-controlled prep and low-odour films for occupied homes, with written cure and ventilation guidance at handover.",
          icon: Clock,
          accent: "tertiary" as const,
        },
        {
          title: "Documented quality",
          description:
            "Larger scopes can include independent QA and manufacturer warranty paths, execution to data sheet, not guesswork.",
          icon: CheckSquare,
          accent: "secondary" as const,
        },
        {
          title: "Director oversight",
          description:
            "Premium residential projects receive hands-on site leadership, not anonymous subcontractor-only crews.",
          icon: Users,
          accent: "tertiary" as const,
        },
      ]}
      narrative={{
        heading: "Estate façades, interiors, and roofs",
        paragraphs: [
          "Homeowners in Roodepoort, Krugersdorp, Sandton estates, and South Rand townhouses need finishes that survive Highveld UV — not hardware-store shortcuts.",
          "Estate and townhouse complexes may still require HOA colour approval and security inductions. We supply mock-ups and phased access plans that respect community rules.",
          "Heat-reflective roof coatings and durable exterior systems extend service life when applied after sound substrate preparation, especially on top-floor and west-facing elevations.",
        ],
      }}
      serviceLinks={[
        {
          href: "/painting/interior-painting",
          label: "Interior painting",
          blurb: "Dustless prep and premium finishes for occupied homes.",
        },
        {
          href: "/painting/external-walls",
          label: "External wall painting",
          blurb: "Elastomeric and breathable façade systems for Highveld exposure.",
        },
        {
          href: "/painting/roof-painting",
          label: "Roof painting",
          blurb: "Tile, IBR, and membrane-compatible protective roof systems.",
        },
        {
          href: "/painting/stucco-wall-coatings",
          label: "Stucco & wall coatings",
          blurb: "Textured and elastomeric finishes for estate façades.",
        },
      ]}
      faqs={faqs}
    />
  );
}
