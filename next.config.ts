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
  // English is served at the root and Arabic under /ar/: "/work/" shows the /en/work/ page.
  async redirects() {
    return [
      { source: "/en", destination: "/", permanent: true },
      { source: "/en/:path+", destination: "/:path+/", permanent: true },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [],
      // after public files, so /projects/*.webp and the icons are served as they are
      afterFiles: [
        { source: "/", destination: "/en/" },
        { source: "/:path((?!ar(?:/|$)|en(?:/|$)|api/|_next/).+)", destination: "/en/:path" },
      ],
      fallback: [],
    };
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
