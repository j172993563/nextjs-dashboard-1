import type { NextConfig } from "next";

const config: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.jobleads.com",
        port: "",
        pathname: "/cdn-cgi/image/w=120,h=120,f=webp/nuxt/images/search/**",
        search: "",
      },
    ],
  },
};

export default config;
