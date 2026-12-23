import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  // A narrow CSP that can't break scripts, styles or the booking embed: it blocks
  // other sites from framing this one, plugins, <base> hijacking, and form posts
  // to other origins.
  {
    key: "Content-Security-Policy",
    value: "frame-ancestors 'self'; object-src 'none'; base-uri 'self'; form-action 'self'",
  },
  // Browsers ignore HSTS over plain HTTP, so this is safe before HTTPS is set up.
  // No includeSubDomains: other subdomains may not serve HTTPS.
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
];

/** Addresses from earlier versions of operzaa.com, so old links and search results still land. */
const redirects = [
  { source: "/index.html", destination: "/" },
  { source: "/solutions", destination: "/services/" },
  { source: "/how-it-works", destination: "/about/#approach-heading" },
  { source: "/blog", destination: "/insights/" },
  { source: "/blog/:slug", destination: "/insights/:slug/" },
  { source: "/privacy-policy", destination: "/privacy/" },
  { source: "/free-website-audit", destination: "/free-visibility-assessment/" },
  { source: "/insights/category/seo", destination: "/insights/category/search-engine-optimization/" },
  { source: "/insights/category/ai-search", destination: "/insights/category/ai-search-optimization/" },
  { source: "/insights/category/sales-revenue", destination: "/insights/category/sales-revenue-operations/" },
  { source: "/assets/og-image.png", destination: "/og-image.png" },
  { source: "/favicon.svg", destination: "/icon.svg" },
];

const nextConfig: NextConfig = {
  // The addresses already indexed by Google end in a slash. Keep them that way.
  trailingSlash: true,
  poweredByHeader: false,
  reactStrictMode: true,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return redirects.map((r) => ({ ...r, permanent: true }));
  },
};

export default nextConfig;
