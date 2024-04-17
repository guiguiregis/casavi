/** @type {import('next').NextConfig} */
const nextConfig = {
    i18n: {
        locales: ['en', 'es'],
        defaultLocale: 'en',
        // If you want to redirect the root to /en, you can add:
        // localeDetection: false,
      },
      images: {
        domains: ['cdn.sanity.io'], // Add Sanity.io CDN domain here
      },
};

export default nextConfig;
