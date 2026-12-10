import createMDX from "@next/mdx";
import { projectRedirects } from "./app/data/projects.mjs";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Configure `pageExtensions` to include markdown and MDX files
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  redirects() {
    return [
      {
        source: "/projects/explore",
        destination: "/projects",
        permanent: true,
      },
      ...projectRedirects,
    ];
  },
  images: {
  remotePatterns: [
        new URL('https://api-assets.clashofclans.com/leagues/**'),
        new URL('https://i.scdn.co/image/**'),
      ],
  },

  // Optionally, add any other Next.js config below
};

const withMDX = createMDX({
  // Add markdown plugins here, as desired
});

// Merge MDX config with Next.js config
export default withMDX(nextConfig);
