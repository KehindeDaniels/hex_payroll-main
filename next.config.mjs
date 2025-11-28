/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/",
        destination: "/dashboard",
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "hex-software-public.s3.amazonaws.com",
        port: "",
        pathname: "/employees/**",
      },
      {
        protocol: "https",
        hostname: "hex-software-public.s3.amazonaws.com",
        port: "",
        pathname: "/company/**",
      },
    ],
  },
};

export default nextConfig;
