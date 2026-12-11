import type { NextConfig } from "next";

const repositoryName = process.env.GITHUB_REPOSITORY?.split("/")[1];

const nextConfig: NextConfig = {
  cacheComponents: false,
  output: "export",
  ...(repositoryName ? { basePath: `/${repositoryName}` } : {}),
};

export default nextConfig;
