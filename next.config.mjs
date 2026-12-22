/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [{ source: '/work/survey', destination: '/study/bam700', permanent: true }];
  },
  async rewrites() {
    return [
      { source: '/risk-seminar', destination: '/risk-seminar/index.html' },
      { source: '/risk-seminar/dasgal', destination: '/risk-seminar/dasgal.html' },
    ];
  },
};

export default nextConfig;
