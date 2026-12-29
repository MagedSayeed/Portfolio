import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Vercel's image optimizer is off on purpose: the free plan has a monthly
  // limit. Files in /public are served as they are, so keep them small.
  images: { unoptimized: true },
  // Links to the CV under its first name keep working.
  redirects: async () => [{ source: "/Maged-Sayed-Resume.pdf", destination: "/Maged_Sayed_CV.pdf", permanent: true }],
};

export default nextConfig;
