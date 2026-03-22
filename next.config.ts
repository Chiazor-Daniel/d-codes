import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Reduce max memory usage during compilation
    webpackMemoryOptimizations: true,
  },
  // Increase memory limit for the compiler worker
  // Note: This is an internal setting but helpful for large builds on Windows
  webpack: (config, { isServer }) => {
    if (config.cache && config.cache.type === 'filesystem') {
      config.cache.maxMemoryGenerations = isServer ? 5 : 10;
    }
    return config;
  },
  turbopack: {},
};

export default nextConfig;
