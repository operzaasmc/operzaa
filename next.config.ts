import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  async redirects() {
    return [
      // Old static-site URLs, kept so existing links and search results still land.
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/solutions/", destination: "/services/", permanent: true },
      { source: "/how-it-works/", destination: "/about/#approach", permanent: true },
      { source: "/blog/", destination: "/insights/", permanent: true },
      { source: "/blog/:slug/", destination: "/insights/:slug/", permanent: true },
      { source: "/assets/og-image.png", destination: "/og-image.png", permanent: true },
      { source: "/free-website-audit/", destination: "/free-visibility-assessment/", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
