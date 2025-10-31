/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [
      'i.dummyjson.com',
      'dummyjson.com',
      'cdn.dummyjson.com' // ✅ add this domain
    ],
  },
};

module.exports = nextConfig;
