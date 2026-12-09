/** @type {import('next').NextConfig} */
const nextConfig = {
  // The onboarding flow calls the BigTom API on relative paths (/v1/...).
  // In production bigtom.ai serves those itself. For local development,
  // set BIGTOM_API_ORIGIN (e.g. https://app.bigtom.ai) to proxy them.
  async rewrites() {
    const origin = process.env.BIGTOM_API_ORIGIN;
    return origin ? [{ source: "/v1/:path*", destination: `${origin}/v1/:path*` }] : [];
  },
};

export default nextConfig;
