/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone", // small self-contained server for Docker
  poweredByHeader: false,
};

export default nextConfig;
