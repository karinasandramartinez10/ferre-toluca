const CLOUDINARY_CLOUD_NAME = "dyvt4h3wb";

const nextConfig = {
  typescript: { tsconfigPath: "tsconfig.build.json" },
  images: {
    qualities: [75, 100],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: `/${CLOUDINARY_CLOUD_NAME}/image/upload/**`,
        port: "",
      },
    ],
  },
};

export default nextConfig;
