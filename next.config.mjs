/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  webpack: (config) => {
    // TS fayllaridagi `./foo.js` ko'rinishidagi importlarni `./foo.ts` ga
    // yechish uchun (ESM/NodeNext uslubi). Yadro kutubxonasi shu uslubda yozilgan.
    config.resolve.extensionAlias = {
      ".js": [".ts", ".tsx", ".js"],
      ".jsx": [".tsx", ".jsx"],
    };
    return config;
  },
};

export default nextConfig;
