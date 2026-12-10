import type { NextConfig } from "next";
import { CITIES } from "./lib/data/cities";
import { EXCLUDED_STATE_SLUGS, isExcludedStateSlug } from "./lib/data/footprint";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  serverExternalPackages: ['nodemailer'],
  async redirects() {
    // Consolidate the removed templated "hard money loans {city}" blog guides
    // into their canonical /lending/{state}/{city} pages. These blog posts
    // duplicated the lending pages and were getting crawled-but-not-indexed by
    // Google. 301 keeps any earned authority and external links pointing at the
    // single strong page per market.
    const blogGuides = CITIES.map((city) => {
      const source = `/blog/hard-money-loans-${city.citySlug}-${city.stateAbbreviation.toLowerCase()}`;
      // Cities outside the 40-state footprint go straight to /markets, not through a second redirect.
      return isExcludedStateSlug(city.stateSlug)
        ? { source, destination: '/markets', statusCode: 301 as const }
        : { source, destination: `/lending/${city.stateSlug}/${city.citySlug}`, permanent: true };
    });
    // States outside the owner's approved 40-state footprint: their state and city
    // pages are taken down and 301-redirected to /markets.
    const removedStates = EXCLUDED_STATE_SLUGS.flatMap((slug) => [
      { source: `/lending/${slug}`, destination: '/markets', statusCode: 301 as const },
      { source: `/lending/${slug}/:path*`, destination: '/markets', statusCode: 301 as const },
    ]);
    return [...removedStates, ...blogGuides];
  },
};

export default nextConfig;
