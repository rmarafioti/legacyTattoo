// Next.js config. next/image may load remote images only from this website's own Cloudinary
// folder (docs/site.md), never from all of res.cloudinary.com.

// The Cloudinary folder of the site's own images (docs/site.md).
const STATIC_FOLDER = "legacy_tattoo";

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      // This website's own static images.
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: `/dzpne110u/image/upload/**/${STATIC_FOLDER}/**`,
      },
    ],
  },
};

export default nextConfig;
