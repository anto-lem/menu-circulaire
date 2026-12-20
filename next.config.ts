import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/:chemin*",
        headers: [
          // Sans cet en-tête, la politique dépend du navigateur. On la déclare :
          // les autres sites ne reçoivent que l'origine, jamais le chemin ni la
          // chaîne de requête.
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
