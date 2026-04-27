/** @type {import('next').NextConfig} */
const nextConfig = {
    reactCompiler : true,
    reactStrictMode: false,
   async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: '*' },
          { key: 'Access-Control-Allow-Methods', value: 'GET, POST, PUT, DELETE, OPTIONS' },
          { key: 'Access-Control-Allow-Headers', value: 'Content-Type, Authorization' },
        ],
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'https://sep.shaparak.ir/:path*',
      },
    {
    source: '/api/:path*',
    destination: 'https://shop.pedarpesar.com/:path*'
    }
    ];
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  output: 'standalone',
    images: {
        domains: ['secure.gravatar.com','shop.pedarpesar.com', "pedarpesar.kiboweb.com"],
    },
  experimental: {
turbopackFileSystemCacheForDev : true,
  appDir: true,
  prefetch: false,
},

};

module.exports = nextConfig;



// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//     reactCompiler : true,
//  experimental : {
//   turbopackFileSystemCacheForDev : true,
//  }
// };

// export default nextConfig;
