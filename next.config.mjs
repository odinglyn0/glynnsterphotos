/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  experimental: {
    staleTimes: {
      dynamic: 0,
      static: 0,
    },
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload'
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin'
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()'
          },
          {
            key: 'Content-Security-Policy',
            value: "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://eu.i.posthog.com https://eu-assets.i.posthog.com https://js.intercomcdn.com https://widget.intercom.io https://js.datadome.co https://api-js.datadome.co https://*.datadome.co https://dd.odinglynn.com https://fonts.intercomcdn.com; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data: https://eu-assets.i.posthog.com https://js.intercomcdn.com https://uploads.intercomcdn.com https://uploads.intercomusercontent.com https://static.intercomassets.com; font-src 'self' data: https://js.intercomcdn.com https://fonts.gstatic.com; connect-src 'self' https://eu.i.posthog.com https://eu-assets.i.posthog.com https://api-iam.intercom.io https://api-ping.intercom.io wss://nexus-websocket-a.intercom.io https://uploads.intercomcdn.com https://uploads.intercomusercontent.com https://api-js.datadome.co https://*.datadome.co https://dd.odinglynn.com; frame-src 'self' https://*.datadome.co https://dd.odinglynn.com; worker-src 'self' blob: https://*.datadome.co https://dd.odinglynn.com; object-src 'none';"
          }
        ]
      }
    ]
  }
}

export default nextConfig
