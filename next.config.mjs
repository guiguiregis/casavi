/** @type {import('next').NextConfig} */
const nextConfig = {
    i18n: {
        locales: ['en', 'es'],
        defaultLocale: 'en',
        // If you want to redirect the root to /en, you can add:
        // localeDetection: false,
      },
};

export default nextConfig;
