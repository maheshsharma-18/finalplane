import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: [
    "@shipflow/api",
    "@shipflow/auth",
    "@shipflow/db",
    "@shipflow/env",
    "@shipflow/github",
    "@shipflow/ai",
    "@shipflow/workflows",
    "@shipflow/ui"
  ]
};

export default nextConfig;
