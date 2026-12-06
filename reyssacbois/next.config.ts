import type { NextConfig } from "next";

const STATIC_ASSET_CACHE = "public, max-age=604800, stale-while-revalidate=86400"; // 7 jours

const nextConfig: NextConfig = {
  // SEO : désactive le streaming des métadonnées pour tous les user-agents.
  // Sans ça, <title>/<meta> peuvent être émis après </head> (constaté en prod
  // sur /categories/panneaux et les fiches produits), y compris pour Googlebot.
  htmlLimitedBots: /.*/,
  poweredByHeader: false,

  async headers() {
    return [
      {
        // En-têtes de sécurité de base (signal de confiance, sans impact fonctionnel).
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      // Fichiers de /public : par défaut Vercel les sert avec max-age=0 (revalidation à chaque vue).
      { source: "/img/:path*", headers: [{ key: "Cache-Control", value: STATIC_ASSET_CACHE }] },
      { source: "/og-reyssac-bois.jpg", headers: [{ key: "Cache-Control", value: STATIC_ASSET_CACHE }] },
      { source: "/logo-reyssac-bois.png", headers: [{ key: "Cache-Control", value: STATIC_ASSET_CACHE }] },
    ];
  },
};

export default nextConfig;
