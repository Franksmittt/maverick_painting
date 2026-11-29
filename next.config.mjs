/** @type {import('next').NextConfig} */
const nextConfig = {
    // Serve static image files directly. Vercel Image Optimization is returning
    // 402 OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED on production, which blanks
    // most next/image assets across service pages even though /images/* exists.
    images: {
        unoptimized: true,
    },
    async redirects() {
        const toPaintingServices = (sources) =>
            sources.map((source) => ({
                source,
                destination: "/painting-services",
                permanent: true,
            }));

        return [
            {
                source: "/painting/body-corporate-painting",
                destination: "/painting/body-corporate",
                permanent: true,
            },
            {
                source: "/painting/industrial-painting",
                destination: "/painting/industrial",
                permanent: true,
            },
            {
                source: "/parking-garage",
                destination: "/painting/parking-garage-painting",
                permanent: true,
            },
            {
                source: "/sans-line-marking",
                destination: "/painting/road-marking",
                permanent: true,
            },
            {
                source: "/painting",
                destination: "/painting-services",
                permanent: true,
            },
            {
                source: "/line-marking",
                destination: "/painting/road-marking",
                permanent: true,
            },
            {
                source: "/rope-access",
                destination: "/access-solutions/rope-access-painting",
                permanent: true,
            },
            {
                source: "/body-corporate-painting",
                destination: "/painting/body-corporate",
                permanent: true,
            },
            {
                source: "/industrial-painting",
                destination: "/painting/industrial",
                permanent: true,
            },
            // Retired non-painting hubs and spokes → painting focus
            ...toPaintingServices([
                "/structural-repairs",
                "/structural-repairs/:path*",
                "/waterproofing-services",
                "/waterproofing",
                "/waterproofing/:path*",
                "/damp-proofing-services",
                "/damp-proofing",
                "/damp-proofing/:path*",
                "/specialized-coatings",
                "/specialized-coatings/:path*",
                "/coatings",
                "/coatings/:path*",
                "/coatings/hygienic-food-grade-flooring",
                "/basement-tanking",
                "/expansion-joints",
                "/crack-injection",
                "/flat-roof-waterproofing",
                "/leaking-balconies",
                "/concrete-spalling",
                "/rising-damp",
                "/epoxy-flooring",
                // Retired location×service combos that were non-painting
                "/locations/sandton/leaking-balconies",
                "/locations/midrand/industrial-epoxy",
                "/locations/centurion/hygienic-food-grade",
                "/locations/centurion/rising-damp",
                "/locations/pretoria-east/leaking-balconies",
                "/locations/pretoria-east/flat-roofs",
                "/locations/isando/hygienic-food-grade",
                "/locations/isando/industrial-epoxy",
                "/locations/boksburg/industrial-epoxy",
                "/locations/germiston/concrete-spalling",
                "/locations/kempton-park/industrial-epoxy",
                "/locations/alberton/leaking-balconies",
                "/locations/glenvista/leaking-balconies",
                "/locations/roodepoort/basement-tanking",
                "/locations/roodepoort/rising-damp",
                "/locations/roodepoort/concrete-spalling",
                "/locations/krugersdorp/basement-tanking",
                "/locations/krugersdorp/rising-damp",
            ]),
            // Retired non-painting blog guides → main blog index
            {
                source: "/blog/waterproofing",
                destination: "/blog",
                permanent: true,
            },
            {
                source: "/blog/waterproofing/:path*",
                destination: "/blog",
                permanent: true,
            },
            {
                source: "/blog/structural-remediation",
                destination: "/blog",
                permanent: true,
            },
            {
                source: "/blog/structural-remediation/:path*",
                destination: "/blog",
                permanent: true,
            },
            ...[
                "rising-damp-vs-condensation-gauteng",
                "highveld-climate-concrete-roof-damage",
                "positive-negative-side-waterproofing",
                "parking-garage-concrete-spalling-repair",
                "r638-food-safety-flooring-regulations",
                "industrial-expansion-joint-failure",
                "roof-leak-insurance-claims-maintenance",
                "sans-10021-waterproofing",
            ].map((slug) => ({
                source: `/blog/${slug}`,
                destination: "/blog",
                permanent: true,
            })),
        ];
    },
    // SEO Checklist: React Strict Mode for better development experience and error detection
    reactStrictMode: true,
    
    // GSC Optimization: Trailing slash consistency for canonical URLs
    trailingSlash: false,
    
    // FIX: Removing the problematic experimental block entirely to prevent the "Cannot find module 'critters'" build failure
    // The previous flags (optimizeCss: true) introduced an unstable, complex dependency.
    experimental: {
        // Keeping a blank experimental block is safest for build stability.
    },
};

export default nextConfig;
