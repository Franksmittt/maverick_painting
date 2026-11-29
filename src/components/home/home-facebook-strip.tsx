import { Facebook } from "lucide-react";
import { siteConfig } from "@/lib/seo";
import { nap } from "@/lib/nap";

/** Brand-aligned social proof strip — Facebook is the primary owned channel while GBP is unavailable. */
export function HomeFacebookStrip() {
  return (
    <section className="section-flow border-y border-[#2a2e33] bg-[#050505]" aria-labelledby="facebook-strip-heading">
      <div className="page-container">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="type-eyebrow mb-2 text-secondary">Follow the work</p>
            <h2 id="facebook-strip-heading" className="type-h3 mb-2">
              See finished projects on Facebook
            </h2>
            <p className="type-body m-0 text-zinc-500">
              Stucco finishes, exterior programmes, and industrial floors — follow Maverick Painters for project
              photos and updates. Call {nap.phone.display} when you&apos;re ready for a quote.
            </p>
          </div>
          <a
            href={siteConfig.social.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-3 rounded-lg bg-secondary px-6 py-3 text-base font-bold text-primary transition hover:bg-[#4AD5E2]"
          >
            <Facebook className="h-5 w-5" aria-hidden />
            Follow on Facebook
          </a>
        </div>
      </div>
    </section>
  );
}
