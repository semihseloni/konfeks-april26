/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The App Router owns /es and /de as explicit routes.
  // Pages Router i18n would intercept those paths before they reach the app.
  async redirects() {
    return [{ source: '/en', destination: '/', permanent: true }]
  },
}

export default nextConfig
