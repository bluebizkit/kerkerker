import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Vercel 上关掉 standalone：Next 16.3 + Vercel adapter 时，standalone 会让构建在 onBuildComplete 读 .next/next-server.js.nft.json 报 ENOENT（vercel/next.js#96646）
  // Vercel 构建环境自带 VERCEL=1；Docker / 自建部署时 VERCEL 未设置，仍用 standalone
  output: process.env.VERCEL ? undefined : 'standalone',
  
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
      {
        protocol: 'http',
        hostname: '**',
      },
    ],
    unoptimized: true,
  },
};

export default nextConfig;
