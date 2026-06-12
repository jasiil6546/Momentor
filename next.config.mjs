/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export', // <--- Added this to generate the 'out' folder

  // Compress responses
  compress: true,

  // Prevent exposing powered-by header
  poweredByHeader: false,

  images: {
    // When using output: 'export', images MUST be unoptimized 
    // because the Next.js Image Optimization API requires a Node.js server to run
    unoptimized: true, 
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.prod.website-files.com',
        pathname: '**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '**',
      },
      {
        protocol: 'https',
        hostname: 'momentor.in',
        pathname: '**',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        pathname: '**',
      },
    ],
  },
};

export default nextConfig;