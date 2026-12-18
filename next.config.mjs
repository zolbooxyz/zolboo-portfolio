/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return [{ source: '/risk-seminar', destination: '/risk-seminar/index.html' }];
  },
};

export default nextConfig;
