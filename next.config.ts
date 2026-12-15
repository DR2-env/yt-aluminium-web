import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  // Keep links from the old Weebly site (and Google's index of it) working.
  async redirects() {
    return [
      { source: "/contact-us.html", destination: "/contact", permanent: true },
      { source: "/about-us.html", destination: "/about", permanent: true },
      { source: "/our-products.html", destination: "/products", permanent: true },
      { source: "/new-stock.html", destination: "/products?tag=new", permanent: true },
      { source: "/index.html", destination: "/", permanent: true },
      // Old shop pages (still in Google's index).
      { source: "/store/:path*", destination: "/products", permanent: true },
      // BL01 was replaced by the new roller blind set.
      { source: "/products/item/bl01", destination: "/products/item/bl01-new", permanent: true },
      { source: "/:lang(zh|ko|ar)/products/item/bl01", destination: "/:lang/products/item/bl01-new", permanent: true },
      // Old downloadable price lists. Temporary, so a current list can take this address later.
      { source: "/uploads/:path(.*\\.pdf)", destination: "/contact", permanent: false },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
