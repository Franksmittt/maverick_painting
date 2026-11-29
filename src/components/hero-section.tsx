import Image from "next/image";
import Link from "next/link";
import { nap } from "@/lib/nap";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-primary sm:min-h-[88vh] sm:items-center">
      <Image
        src="/images/brand/stucco-walls-dining.jpg"
        alt="Stucco wall finishes by Maverick Painters"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center scale-105 motion-safe:animate-hero-ken"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-primary via-primary/75 to-primary/35 sm:bg-gradient-to-r sm:from-primary/90 sm:via-primary/55 sm:to-primary/20"
        aria-hidden
      />

      <div className="page-container relative z-10 w-full pb-14 pt-28 sm:pb-20 sm:pt-32">
        <div className="max-w-2xl motion-safe:animate-hero-rise">
          <p className="mb-5 inline-flex items-baseline gap-2 text-4xl font-extrabold uppercase tracking-tight leading-none sm:text-5xl lg:text-6xl">
            <span className="text-secondary">Maverick</span>
            <span className="text-white">Painters</span>
          </p>
          <h1 className="mb-4 max-w-xl text-2xl font-bold uppercase leading-snug tracking-tight text-white sm:text-3xl">
            Painting that shows.
          </h1>
          <p className="mb-8 max-w-md text-base font-medium leading-relaxed text-white/85 sm:text-lg">
            Interior, exterior, stucco, and industrial finishes across Gauteng — owner supervised, quote ready.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={nap.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg bg-whatsapp-green px-8 py-3.5 text-lg font-bold text-primary shadow-lg transition hover:bg-[#25C356] focus:outline-none focus:ring-4 focus:ring-whatsapp-green/40"
            >
              WhatsApp for a quote
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg border border-white/30 px-8 py-3.5 text-base font-semibold text-white transition hover:border-secondary hover:text-secondary"
            >
              Or request a call back
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
