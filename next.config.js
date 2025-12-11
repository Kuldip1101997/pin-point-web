/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  trailingSlash: true,
  basePath: "",
  exportPathMap: async function (
    _defaultPathMap,
    { dev, dir, outDir, distDir, buildId }
  ) {
    return {
      "/": { page: "/" },
      "/#about": { page: "/" },
      "/#ourProduct": { page: "/" },
      "/#contactPage": { page: "/" },
      "/products":{page:"/products"}

    };
  },
}

module.exports = nextConfig
