import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots {
  // Crawling stays open so search engines can read the sitewide noindex.
  return { rules: { userAgent: "*", allow: "/" } };
}
