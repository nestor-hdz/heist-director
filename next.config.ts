import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // Ancla el root al directorio del proyecto para evitar confusión
    // con otros lockfiles en directorios superiores
    root: __dirname,
  },
};

export default nextConfig;
