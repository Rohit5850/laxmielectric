/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/contact", destination: "/booking", permanent: true },
      { source: "/book", destination: "/booking", permanent: true },
    ];
  },
};

export default nextConfig;
