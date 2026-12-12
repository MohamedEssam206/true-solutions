import type { NextConfig } from "next";

/**
 * Pages are still pre-rendered as static HTML; the server is only needed for /api/contact.
 * Host on a Node.js platform (Vercel recommended) and set the variables from .env.example there.
 */
const nextConfig: NextConfig = {
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // 90 keeps project screenshots crisp on the cards; 75 is Next's default for everything else
    qualities: [75, 90],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
