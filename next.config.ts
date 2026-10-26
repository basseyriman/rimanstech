import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    const toEngineering = "/services/software-product-engineering";
    const toAiProduct = "/services/ai-product-development";
    const toIntegration = "/services/ai-integration-automation";
    return [
      { source: "/services/software-development", destination: toEngineering, permanent: true },
      { source: "/services/mvp-prototype", destination: toEngineering, permanent: true },
      { source: "/services/ai-strategy", destination: toEngineering, permanent: true },
      { source: "/services/machine-learning", destination: toAiProduct, permanent: true },
      { source: "/services/ai-research", destination: toAiProduct, permanent: true },
      { source: "/services/ai-integration", destination: toIntegration, permanent: true },
      { source: "/services/automation", destination: toIntegration, permanent: true },
      { source: "/services/data-analytics", destination: toIntegration, permanent: true },
      { source: "/products/ai-quest", destination: "/ai-quest", permanent: false },
      { source: "/products/young-ai-explorer", destination: "/products/young-ai-explorers", permanent: false },
      { source: "/products/younger-ai-explorer", destination: "/products", permanent: false },
    ];
  },
};

export default nextConfig;
