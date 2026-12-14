import type { NextConfig } from "next";

// Allow next/image to load from R2 public URL when configured
function r2RemotePatterns(): NextConfig['images'] {
  const raw = process.env.R2_PUBLIC_URL
  if (!raw) return undefined
  try {
    const { hostname } = new URL(raw)
    return { remotePatterns: [{ protocol: 'https', hostname }] }
  } catch {
    return undefined
  }
}

const nextConfig: NextConfig = {
  images: r2RemotePatterns(),
  output: process.env.DOCKER_BUILD === '1' ? 'standalone' : undefined,
  // Prevent Turbopack from bundling Prisma — it must be loaded from node_modules at runtime
  // so the generated .prisma/client (with WASM query compiler) resolves correctly.
  serverExternalPackages: [
    '@prisma/client',
    '@prisma/adapter-pg',
    '@prisma/driver-adapter-utils',
    '.prisma',
  ],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
