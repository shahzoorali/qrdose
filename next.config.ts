import type { NextConfig } from "next";

const designerPages = ["pricing", "faq", "contact", "disclaimer", "privacy-policy", "terms-of-service"];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Self-contained server build for Docker/ECS deployment.
  output: "standalone",
  // Native module (prebuilt binary) used to render printable cards —
  // must run as-is on the server, not get bundled through webpack.
  serverExternalPackages: ["@napi-rs/canvas"],
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/login.html", destination: "/login", permanent: true },
      { source: "/signup.html", destination: "/signup", permanent: true },
      { source: "/forgot-password.html", destination: "/forgot-password", permanent: true },
      ...designerPages.map((page) => ({
        source: `/${page}.html`,
        destination: `/${page}`,
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
