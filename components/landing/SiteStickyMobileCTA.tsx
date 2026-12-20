'use client';

import { usePathname } from "next/navigation";
import StickyMobileCTA from "@/components/landing/StickyMobileCTA";

// Legal and disclosure pages stay as they are; everything else in the marketing
// site gets the same phone Call / Text / Get Terms bar the homepage already has.
const EXCLUDED_PREFIXES = ["/privacy", "/terms", "/state-disclosures", "/licensing"];

const SiteStickyMobileCTA = () => {
  const pathname = usePathname() || "/";
  if (EXCLUDED_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`))) return null;
  return <StickyMobileCTA />;
};

export default SiteStickyMobileCTA;
