import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // the jewelry page became part of the dropshipping one
  redirects: () => [
    { source: "/projects/anti-tarnish-jewelry", destination: "/projects/dropshipping-challenge", permanent: true },
  ],
};

export default nextConfig;
