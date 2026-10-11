import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  env: {
    // frozen when the build runs, so the footer's "last updated" stamp means
    // the last deploy (in `next dev` it's simply when the server started)
    NEXT_PUBLIC_BUILD_DATE: new Date().toISOString(),
  },
};

export default nextConfig;
