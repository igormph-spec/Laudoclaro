/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [{ source: '/coluna', destination: '/coluna/index.html' }]
  },
}

module.exports = nextConfig
