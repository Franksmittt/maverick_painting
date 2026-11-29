import { withOgImage } from "@/lib/page-metadata";
import { ContactPageContent } from "@/components/contact/contact-page-content";

export const metadata = withOgImage({
  title: "Contact Maverick Painters | Free Painting Quote Gauteng",
  description:
    "Contact Maverick Painters for a free site assessment and quote. Interior, exterior, stucco, industrial painting, and epoxy floors for body corporates, homes, and commercial assets across Gauteng.",
  path: "/contact",
});

export default function ContactPage() {
  return <ContactPageContent />;
}
