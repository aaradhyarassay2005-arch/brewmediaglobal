/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Export the whole site as static HTML/CSS/JS into ./out — deployable to any
  // static host (Cloudflare Pages, Netlify, etc.). The site has no server code.
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
