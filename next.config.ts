import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/admin/login", destination: "/?tab=staff", permanent: false },
      { source: "/tutor/login", destination: "/?tab=staff", permanent: false },
      { source: "/student/login", destination: "/?tab=student", permanent: false },
    ];
  },
};

export default nextConfig;
