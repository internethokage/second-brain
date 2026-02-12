/** @type {import('next').NextConfig} */
const nextConfig = {
  // Allow reading brain docs from outside the app directory
  experimental: {
    serverComponentsExternalPackages: ['shiki'],
  },
}

export default nextConfig
