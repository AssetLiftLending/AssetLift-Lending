import type { NextConfig } from "next";
import { CITIES } from "./lib/data/cities";
import {
  REMOVED_ANSWER_SLUGS,
  REMOVED_BLOG_SLUGS,
  REMOVED_CITY_BLOG_SLUGS,
  REMOVED_STATE_SLUGS,
} from "./lib/data/non-lending-states";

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
    const cityRedirects = CITIES.map((city) => ({
      source: `/blog/hard-money-loans-${city.citySlug}-${city.stateAbbreviation.toLowerCase()}`,
      destination: `/lending/${city.stateSlug}/${city.citySlug}`,
      permanent: true,
    }));

    // Arizona, Utah, California, Minnesota, Nevada and Oregon are removed from
    // the lending footprint (see lib/data/non-lending-states.ts).
    // Their state, city and blog pages redirect to the markets page, which
    // lists where AssetLift does lend.
    const removedStateRedirects = REMOVED_STATE_SLUGS.flatMap((slug) => [
      { source: `/lending/${slug}`, destination: '/markets', permanent: true },
      { source: `/lending/${slug}/:path*`, destination: '/markets', permanent: true },
    ]);
    const removedBlogRedirects = [...REMOVED_BLOG_SLUGS, ...REMOVED_CITY_BLOG_SLUGS].map((slug) => ({
      source: `/blog/${slug}`,
      destination: '/markets',
      permanent: true,
    }));

    const removedAnswerRedirects = REMOVED_ANSWER_SLUGS.map((slug) => ({
      source: `/answers/${slug}`,
      destination: '/markets',
      permanent: true,
    }));

    return [...cityRedirects, ...removedStateRedirects, ...removedBlogRedirects, ...removedAnswerRedirects];
  },
};

export default nextConfig;
